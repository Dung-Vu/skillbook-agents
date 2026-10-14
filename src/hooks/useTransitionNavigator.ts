"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

export interface TransitionNavigator {
  isExiting: boolean;
  navigateTo: (e: React.MouseEvent<HTMLElement> | null, href: string) => void;
}

export function useTransitionNavigator(): TransitionNavigator {
  const router = useRouter();
  const isExiting = false;

  const navigateTo = useCallback(
    (e: React.MouseEvent<HTMLElement> | null, href: string) => {
      if (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) {
          return;
        }
        e.preventDefault();
      }

      if (typeof window !== "undefined") {
        // 1. Set window.__transition states
        window.__transition = window.__transition || {};
        window.__transition.canvasPaused = true;
        window.__transition.transitionActive = true;
        window.__transition.navigationClickedTime = Date.now();

        // 2. Dispatch canvas-pause event
        window.dispatchEvent(new CustomEvent("canvas-pause"));
      }

      // 3. Delay navigation by 300ms for transition animation
      setTimeout(() => {
        if (typeof window !== "undefined") {
          window.__transition = window.__transition || {};
          window.__transition.navigationExecutedTime = Date.now();
        }
        router.push(href);
      }, 300);
    },
    [router]
  );

  return { isExiting, navigateTo };
}
