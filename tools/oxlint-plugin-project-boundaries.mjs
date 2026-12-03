/**
 * Custom oxlint plugin: enforces the feature-based architecture boundaries.
 *
 * Unlike `eslint/no-restricted-imports`, which only pattern-matches the literal
 * import string, this rule RESOLVES every specifier to a real path first. That
 * is what makes `../lab/lib/experiments` catchable: as text it contains no
 * "features" segment, but it resolves straight into another feature.
 *
 * Zones inside src/:
 *   app/        routing only. A leaf of the graph: nothing may import it.
 *   features/x  self-contained slice. Reachable from app/ only via its index.
 *   everything else (components/, lib/, config/, hooks/, types/) is shared,
 *               lower-level code that must never depend on a feature.
 *
 * Allowed:  anything -> shared | app -> feature public API | feature -> itself
 * Denied:   * -> app | feature -> other feature | shared -> feature
 *           | app -> a feature's internals
 */

import path from "node:path";

const SRC_DIR = "src";
const FEATURES_DIR = "features";
const APP_DIR = "app";

/** Classify an absolute path into an architectural zone. */
function zoneOf(absolutePath, cwd) {
  const relative = path.relative(path.join(cwd, SRC_DIR), absolutePath);
  if (relative === "" || relative.startsWith("..") || path.isAbsolute(relative)) {
    // outside src/
    return null;
  }

  const parts = relative.split(path.sep);

  if (parts[0] === FEATURES_DIR) {
    if (parts.length < 2) return null;
    const inner = parts.slice(2);
    const isBarrel =
      inner.length === 0 || (inner.length === 1 && inner[0].replace(/\.[^.]+$/u, "") === "index");
    return { kind: "feature", name: parts[1], isBarrel };
  }

  if (parts[0] === APP_DIR) return { kind: "app" };

  return { kind: "shared" };
}

/** Resolve an import specifier to an absolute path, or null if external. */
function resolveSpecifier(specifier, filename, cwd) {
  if (specifier.startsWith("@/")) {
    return path.join(cwd, SRC_DIR, specifier.slice(2));
  }
  if (specifier.startsWith("./") || specifier.startsWith("../")) {
    return path.resolve(path.dirname(filename), specifier);
  }
  // bare module: react, next/link, ...
  return null;
}

/**
 * Decide whether `from` may import `to`, and report when it may not.
 * Kept at module level so `create` stays short.
 */
function reportIfForbidden(context, node, from, to) {
  // Nothing may import app/: it is a leaf that only routes.
  if (to.kind === "app" && from.kind !== "app") {
    context.report({
      node,
      message:
        "`app/` only routes, so nothing may import from it. Move the shared code to a feature, to @/components or to @/lib.",
    });
    return;
  }

  if (to.kind !== "feature") return;

  // A feature may freely reach its own internals.
  if (from.kind === "feature" && from.name === to.name) return;

  if (from.kind === "feature") {
    context.report({
      node,
      message: `Feature '${from.name}' must not import feature '${to.name}'. Lift the shared piece to @/components, @/lib or @/config.`,
    });
    return;
  }

  if (from.kind === "shared") {
    context.report({
      node,
      message: `Shared code must not depend on feature '${to.name}': the dependency points the wrong way. Move this file into the feature, or lift what it needs out of the feature.`,
    });
    return;
  }

  // from.kind === "app": public API only.
  if (!to.isBarrel) {
    context.report({
      node,
      message: `Reach feature '${to.name}' through its public API: import from '@/features/${to.name}', not from its internals.`,
    });
  }
}

const featureBoundaries = {
  create(context) {
    const { filename, cwd } = context;
    const from = zoneOf(filename, cwd);
    if (!from) return {};

    function check(node, specifier) {
      if (typeof specifier !== "string") return;
      const resolved = resolveSpecifier(specifier, filename, cwd);
      if (!resolved) return;
      const to = zoneOf(resolved, cwd);
      if (to) reportIfForbidden(context, node, from, to);
    }

    return {
      ImportDeclaration(node) {
        check(node, node.source?.value);
      },
      ExportNamedDeclaration(node) {
        if (node.source) check(node, node.source.value);
      },
      ExportAllDeclaration(node) {
        check(node, node.source?.value);
      },
      ImportExpression(node) {
        if (node.source?.type === "Literal") check(node, node.source.value);
      },
    };
  },
};

export default {
  meta: { name: "boundaries" },
  rules: { "feature-boundaries": featureBoundaries },
};
