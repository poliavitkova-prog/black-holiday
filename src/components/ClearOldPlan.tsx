"use client";

import { useEffect } from "react";

/**
 * Earlier versions saved the last plan in the visitor's browser. The site no longer saves anything,
 * so this deletes what they left behind. It can go once returning visitors have been back.
 */
export function ClearOldPlan() {
  useEffect(() => {
    try {
      window.localStorage.removeItem("black-holiday:last-plan:v1");
    } catch {
      // Storage is blocked, so there is nothing to delete.
    }
  }, []);

  return null;
}
