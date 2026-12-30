import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Real footage now, not photos — interior walkthroughs, compressed from the
 * client's own source files via scripts/optimize-videos.mjs (one-time, not
 * part of the build). One persistent <video> element throughout — swapping
 * `key`/remounting between clips left a gap where nothing was buffered yet,
 * which read as the hero going blank; now we just re-point the same element
 * and explicitly load()+play() the next clip. A single-clip page (e.g. the
 * Home hero) restarts itself without round-tripping through React state.
 */
const defaultClips = [
  { src: "/videos/home-hero.mp4", poster: "/videos/home-hero-poster.jpg" },
];

export default function HeroVideoBackground({ clips = defaultClips }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const videoRef = useRef(null);
  const posterReady = useRef(false);
  const canStart = useRef(false);
  const clip = clips[i % clips.length];
  const single = clips.length <= 1;

  // No `autoPlay`: on a slow connection it starts after a moment of video and
  // then stutters. The still stays up until the browser says it can play the
  // clip through. Also not while the hero is covered by the page.
  const start = () => {
    const v = videoRef.current;
    if (!v || reduce || !posterReady.current || !v.paused || window.scrollY > window.innerHeight) return;
    canStart.current = true;
    v.play().catch(() => {});
  };

  // The still downloads first, on its own, and only then the video, so on a
  // slow connection the two never compete and there is a sharp picture early.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduce) return;
    posterReady.current = false;
    canStart.current = false;
    v.preload = "none";
    const still = new Image();
    still.onload = still.onerror = () => {
      posterReady.current = true;
      v.preload = "auto";
      v.load();
    };
    still.src = clip.poster;
    return () => {
      still.onload = still.onerror = null;
    };
  }, [clip.src, clip.poster, reduce]);

  // The hero stays pinned under the content that slides over it, so the
  // browser still counts it as visible. Pause it by scroll position instead,
  // or it keeps decoding behind the page.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduce) return;
    const onScroll = () => {
      const covered = window.scrollY > window.innerHeight;
      if (covered && !v.paused) v.pause();
      else if (!covered && v.paused && !v.ended && canStart.current) v.play().catch(() => {});
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduce]);

  return (
    <div className="hg-hero__slider">
      <video
        ref={videoRef}
        className="hg-hero__slide hg-hero__video"
        onCanPlayThrough={start}
        // iOS Safari will not buffer ahead of play(), so it never reports
        // the above; it suspends instead, and then we just start.
        onSuspend={start}
        muted
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload="none"
        poster={clip.poster}
        // No native `loop`: it seeks back to the start, and on the deployed
        // site (Brave) that left the video frozen on its last frame. A single
        // clip is restarted with load(), which needs no seek.
        onEnded={(e) => {
          if (!single) return setI((n) => (n + 1) % clips.length);
          canStart.current = false;
          e.target.load();
        }}
      >
        <source src={clip.src} type="video/mp4" />
      </video>

      {clips.length > 1 && (
        <div className="hg-hero__dots" role="tablist" aria-label="Featured interiors">
          {clips.map((c, n) => (
            <button
              key={c.src}
              role="tab"
              aria-selected={n === i}
              aria-label={`Clip ${n + 1}`}
              className={`hg-hero__dot ${n === i ? "is-on" : ""}`}
              onClick={() => setI(n)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
