"use client";

import { useEffect } from "react";

/** Warns before edits are lost, and saves with Ctrl/⌘ + S. */
export function useUnsavedGuard(dirty: boolean, busy: boolean, save: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (dirty && !busy) save();
      }
    };
    const onLeave = (e: BeforeUnloadEvent) => { if (dirty) e.preventDefault(); };
    // In-app links skip beforeunload, so ask before discarding edits.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a[href^='/']:not([target])");
      if (dirty && link && !window.confirm("Leave without saving your changes?")) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("beforeunload", onLeave);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("beforeunload", onLeave);
      document.removeEventListener("click", onClick, true);
    };
  }, [dirty, busy, save]);
}
