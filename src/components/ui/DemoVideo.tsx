"use client";

/**
 * Click-to-play demo video for a project card. Until the visitor presses
 * "Watch demo" only the poster image is on the page: no <video> element, so
 * nothing of the video downloads on page load. Pressing it swaps in a native
 * player (controls, plays inline on phones) and moves focus to it.
 */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";

interface DemoVideoProps {
  src: string;
  poster: string;
  name: string;
}

export function DemoVideo({ src, poster, name }: DemoVideoProps) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!playing) return;
    const v = videoRef.current;
    if (!v) return;
    v.focus();
    v.play().catch(() => {
      /* autoplay refused: the controls are there, the visitor can press play */
    });
  }, [playing]);

  if (playing) {
    return (
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        controls
        playsInline
        preload="auto"
        aria-label={`${name} demo video`}
        style={{ width: "100%", height: "100%", objectFit: "contain", background: "#000" }}
      />
    );
  }

  return (
    <>
      <Image src={poster} alt={name} fill sizes="(max-width: 720px) 90vw, 360px" style={{ objectFit: "cover" }} />
      <div className="demo-video-scrim" aria-hidden="true" />
      <button type="button" className="btn btn-primary demo-video-btn" onClick={() => setPlaying(true)}>
        <Icon name="play" size={14} /> Watch demo
      </button>
      <style>{`
        .demo-video-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgb(0 0 0 / 0.45), transparent 55%);
          pointer-events: none;
        }
        .demo-video-btn {
          position: absolute;
          left: 1rem;
          bottom: 1rem;
          min-height: 44px;
        }
        .demo-video-btn:focus-visible {
          outline: 2px solid var(--c-focus-ring);
          outline-offset: 2px;
        }
      `}</style>
    </>
  );
}
