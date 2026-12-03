/**
 * Custom oxlint plugin: enforces a consistent statement order inside the body
 * of React components and custom hooks.
 *
 * Default order:
 *   1. hooks    - useState / useRef / useRouter / useMemo / useCallback / ...
 *   2. derived  - plain values computed from the above
 *   3. handlers - function declarations and function-valued consts
 *   4. effects  - useEffect / useLayoutEffect / useInsertionEffect
 *   5. guards   - early returns (`if (!data) return null`)
 *   6. return   - the JSX return
 *
 * Effects come after handlers on purpose: an effect usually calls a handler,
 * not the other way around. Reorder via the `groups` option if you disagree.
 *
 * Reports only, never autofixes: moving a statement across a group can break
 * temporal-dead-zone ordering, so the move is left to a human.
 */

const EFFECT_HOOKS = new Set(["useEffect", "useLayoutEffect", "useInsertionEffect"]);

const DEFAULT_GROUPS = ["hooks", "derived", "handlers", "effects", "guards", "return"];

const GROUP_LABELS = {
  hooks: "hook calls",
  derived: "derived values",
  handlers: "functions and handlers",
  effects: "effects",
  guards: "early returns",
  return: "the return statement",
};

/** Resolve `useState` and `React.useState` to "useState". */
function calleeName(callee) {
  if (!callee) return null;
  if (callee.type === "Identifier") return callee.name;
  if (callee.type === "MemberExpression" && callee.property?.type === "Identifier") {
    return callee.property.name;
  }
  return null;
}

/** Return the hook name if `expr` is a `use*()` call, else null. */
function hookNameOf(expr) {
  if (expr?.type !== "CallExpression") return null;
  const name = calleeName(expr.callee);
  return name && /^use[A-Z0-9]/u.test(name) ? name : null;
}

function isFunctionValue(node) {
  return node?.type === "ArrowFunctionExpression" || node?.type === "FunctionExpression";
}

/** `if (...) return x` / `if (...) { throw e }` and friends. */
function isGuard(stmt) {
  if (stmt.type !== "IfStatement") return false;
  const branch = stmt.consequent;
  if (branch.type === "ReturnStatement" || branch.type === "ThrowStatement") {
    return true;
  }
  if (branch.type === "BlockStatement") {
    return (
      branch.body.length > 0 &&
      branch.body.every((s) => s.type === "ReturnStatement" || s.type === "ThrowStatement")
    );
  }
  return false;
}

/** Bucket a top-level statement of a component body. null = not enforced. */
function classify(stmt) {
  if (stmt.type === "ReturnStatement") return "return";
  if (isGuard(stmt)) return "guards";
  if (stmt.type === "FunctionDeclaration") return "handlers";

  if (stmt.type === "ExpressionStatement") {
    const hook = hookNameOf(stmt.expression);
    if (!hook) return null;
    return EFFECT_HOOKS.has(hook) ? "effects" : "hooks";
  }

  if (stmt.type === "VariableDeclaration") {
    const declarator = stmt.declarations.find((d) => d.init) ?? stmt.declarations[0];
    const init = declarator?.init;

    const hook = hookNameOf(init);
    if (hook) return EFFECT_HOOKS.has(hook) ? "effects" : "hooks";
    if (isFunctionValue(init)) return "handlers";
    return "derived";
  }

  return null;
}

/** Component or custom hook name, from a declaration or a `const X = () => {}`. */
function functionName(fn) {
  if (fn.type === "FunctionDeclaration") return fn.id?.name ?? null;
  const parent = fn.parent;
  if (parent?.type === "VariableDeclarator" && parent.id?.type === "Identifier") {
    return parent.id.name;
  }
  return null;
}

function isComponentOrHookName(name) {
  return Boolean(name) && (/^[A-Z]/u.test(name) || /^use[A-Z0-9]/u.test(name));
}

const componentOrder = {
  create(context) {
    const configured = context.options?.[0]?.groups;
    const groups = Array.isArray(configured) && configured.length > 0 ? configured : DEFAULT_GROUPS;

    function check(fn) {
      if (fn.body?.type !== "BlockStatement") return;
      if (!isComponentOrHookName(functionName(fn))) return;

      const body = fn.body.body;
      const buckets = body.map((stmt) => classify(stmt));

      // Only police things that actually look like a component or hook body.
      if (!buckets.some((g) => g === "hooks" || g === "effects")) return;

      let highestIndex = -1;
      let highestGroup = null;

      for (const [i, group] of buckets.entries()) {
        if (!group) continue;
        const index = groups.indexOf(group);
        if (index === -1) continue;

        if (index < highestIndex) {
          context.report({
            node: body[i],
            message: `${GROUP_LABELS[group] ?? group} must come before ${
              GROUP_LABELS[highestGroup] ?? highestGroup
            } (expected order: ${groups.join(" -> ")}).`,
          });
          continue;
        }

        highestIndex = index;
        highestGroup = group;
      }
    }

    return {
      FunctionDeclaration: check,
      FunctionExpression: check,
      ArrowFunctionExpression: check,
    };
  },
};

export default {
  meta: { name: "component-order" },
  rules: { order: componentOrder },
};
