// The top of a project page, shared by the page itself (project-detail.tsx)
// and by the glimpse of it at the end of the page before (next-peek.tsx). The
// two must line up to the pixel: the glimpse is what the page slides in over.

/** Space above the banner. */
export const PAGE_TOP = "pt-4 sm:pt-6";

/** The banner's box. */
export const BANNER_BOX = "relative h-48 rounded-xl sm:h-64";

/** `sizes` of the banner: it is as wide as the page's text column. */
export const BANNER_SIZES = "(min-width: 768px) 720px, 100vw";
