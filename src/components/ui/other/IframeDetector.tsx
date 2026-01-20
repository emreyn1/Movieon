"use client";

import { useEffect } from "react";

/**
 * Detects if the app is running inside an iframe and adds a class to the body
 * This allows for iframe-specific styling and behavior
 */
export default function IframeDetector() {
  useEffect(() => {
    // Check if running inside an iframe
    const isInIframe = window.self !== window.top;

    if (isInIframe) {
      document.body.classList.add("in-iframe");
      // Optional: Send message to parent window
      try {
        window.parent.postMessage(
          { type: "IFRAME_LOADED", source: "movieon" },
          "*"
        );
      } catch (e) {
        // Cross-origin restrictions may prevent this
        console.debug("Could not send message to parent window");
      }
    } else {
      document.body.classList.remove("in-iframe");
    }

    return () => {
      document.body.classList.remove("in-iframe");
    };
  }, []);

  return null;
}

