"use client";

import { useEffect } from "react";

// Site-wide: when any audio/video starts playing with sound, pause every other
// audible player on the page. Muted previews (reel hovers, blurred backdrops) are ignored.
export default function MediaFocus() {
  useEffect(() => {
    const onPlay = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLMediaElement) || target.muted) return;
      document.querySelectorAll<HTMLMediaElement>("video, audio").forEach((media) => {
        if (media !== target && !media.muted && !media.paused) media.pause();
      });
    };
    // "play" doesn't bubble, so listen in the capture phase.
    document.addEventListener("play", onPlay, true);
    return () => document.removeEventListener("play", onPlay, true);
  }, []);

  return null;
}
