'use client';

import { useEffect } from 'react';

/**
 * Follow Up Boss injects an untitled iframe named widgetCta.
 * Give it a title so screen readers can identify the frame.
 */
export function WidgetFrameTitle() {
  useEffect(() => {
    const apply = () => {
      document.querySelectorAll('iframe').forEach((frame) => {
        if (frame.getAttribute('title')) return;
        const name = frame.getAttribute('name');
        if (name === 'widgetCta') {
          frame.setAttribute('title', 'Text or call Dr. Jan Duffy');
        }
      });
    };

    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
