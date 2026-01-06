'use client';

import { useEffect, useRef } from 'react';

export default function Player({
  src,
  poster,
  className,
  autoPlay = false,
}: {
  src: string;
  poster?: string;
  className?: string;
  autoPlay?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    let hls: any | null = null;

    const canNativeHls = video.canPlayType('application/vnd.apple.mpegurl');

    if (canNativeHls) {
      video.src = src;
    } else if (typeof window !== 'undefined' && (window as any).Hls) {
      const Hls = (window as any).Hls;
      if (Hls.isSupported()) {
        hls = new Hls();
        hls.loadSource(src);
        hls.attachMedia(video);
      } else {
        video.src = src; // fallback (may not play on some browsers)
      }
    } else {
      // If hls.js not loaded yet, add basic fallback to direct src
      video.src = src;
    }

    return () => {
      if (hls) {
        try {
          hls.destroy();
        } catch {}
      }
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      poster={poster}
      controls
      playsInline
      autoPlay={autoPlay}
      className={className}
    />
  );
}
