import { memo, useEffect, useRef } from "react";
import Hls from "hls.js";

const STREAM_URL =
  "https://stream.mux.com/hUT6X11m1Vkw1QMxPOLgI761x2cfpi9bHFbi5cNg4014.m3u8";

const startPlayback = (video) => video.play().catch(() => {});

export const BackgroundVideo = memo(function BackgroundVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls = null;

    const handleEnded = () => {
      video.currentTime = 0;
      startPlayback(video);
    };

    if (Hls.isSupported()) {
      hls = new Hls();
      hls.loadSource(STREAM_URL);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => startPlayback(video));
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = STREAM_URL;
      video.addEventListener("loadedmetadata", () => startPlayback(video), {
        once: true,
      });
    }

    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("ended", handleEnded);
      video.pause();
      video.removeAttribute("src");
      video.load();
      if (hls) hls.destroy();
    };
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="h-full w-full object-cover"
      />
    </div>
  );
});