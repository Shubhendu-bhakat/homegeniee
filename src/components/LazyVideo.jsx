import { useEffect, useRef } from "react";

/**
 * A muted looping clip that costs nothing until it is on screen: only the
 * poster loads up front, the video downloads and plays when visible, and it
 * pauses again once scrolled or slid away.
 */
export default function LazyVideo({ src, poster }) {
  const ref = useRef(null);

  useEffect(() => {
    const v = ref.current;
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      loop
      muted
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      preload="none"
    />
  );
}
