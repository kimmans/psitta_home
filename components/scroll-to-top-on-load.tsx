"use client";

import { useEffect } from "react";

/**
 * Browsers restore the previous scroll position on reload, so a refreshed
 * page could open halfway down. Always start at the top instead.
 *
 * A fresh visit to a section link (e.g. /#services from a detail page) still
 * jumps to that section, but a reload always starts at the top and drops the
 * leftover #hash so the next reload does too.
 */
export default function ScrollToTopOnLoad() {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const nav = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const isReload = nav?.type === "reload";
    const { hash, pathname, search } = window.location;

    if (isReload && hash) {
      window.history.replaceState(window.history.state, "", pathname + search);
    }
    if (!hash || isReload) {
      window.scrollTo(0, 0);
    }
  }, []);

  return null;
}
