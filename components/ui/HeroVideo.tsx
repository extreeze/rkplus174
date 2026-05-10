"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type ConnectionLike = {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: "change", listener: () => void) => void;
  removeEventListener?: (type: "change", listener: () => void) => void;
};

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout?: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

type HeroVideoProps = {
  videoSrc: string;
  posterSrc?: string;
  className?: string;
};

export function HeroVideo({ videoSrc, posterSrc, className }: HeroVideoProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldUseVideo, setShouldUseVideo] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);

  const posterBackground = useMemo(() => {
    const layers = [
      "linear-gradient(115deg, rgba(6, 12, 20, 0.9) 0%, rgba(16, 34, 51, 0.72) 45%, rgba(7, 14, 24, 0.84) 100%)",
      "radial-gradient(circle at 78% 18%, rgba(162, 184, 210, 0.24), transparent 32rem)",
      "linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0))"
    ];

    if (posterSrc) {
      layers.push(`url("${posterSrc}")`);
    }

    return layers.join(", ");
  }, [posterSrc]);

  useEffect(() => {
    const idleWindow = window as IdleWindow;
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const connection = (navigator as Navigator & { connection?: ConnectionLike }).connection;
    let idleHandle: number | undefined;
    let timeoutHandle: number | undefined;

    const cancelScheduledLoad = () => {
      if (idleHandle !== undefined && idleWindow.cancelIdleCallback) {
        idleWindow.cancelIdleCallback(idleHandle);
      }

      if (timeoutHandle !== undefined) {
        window.clearTimeout(timeoutHandle);
      }

      idleHandle = undefined;
      timeoutHandle = undefined;
    };

    const canLoadVideo = () => {
      const constrainedNetwork =
        connection?.saveData === true || connection?.effectiveType?.includes("2g");

      return !reducedMotionQuery.matches && !mobileQuery.matches && !constrainedNetwork;
    };

    const scheduleVideoLoad = () => {
      cancelScheduledLoad();

      if (!canLoadVideo()) {
        setShouldUseVideo(false);
        setIsReady(false);
        return;
      }

      const enableVideo = () => setShouldUseVideo(true);

      if (idleWindow.requestIdleCallback) {
        idleHandle = idleWindow.requestIdleCallback(enableVideo, { timeout: 900 });
      } else {
        timeoutHandle = window.setTimeout(enableVideo, 260);
      }
    };

    scheduleVideoLoad();

    reducedMotionQuery.addEventListener("change", scheduleVideoLoad);
    mobileQuery.addEventListener("change", scheduleVideoLoad);
    connection?.addEventListener?.("change", scheduleVideoLoad);

    return () => {
      cancelScheduledLoad();
      reducedMotionQuery.removeEventListener("change", scheduleVideoLoad);
      mobileQuery.removeEventListener("change", scheduleVideoLoad);
      connection?.removeEventListener?.("change", scheduleVideoLoad);
    };
  }, []);

  useEffect(() => {
    if (!shouldUseVideo) {
      return;
    }

    const node = rootRef.current;

    if (!node) {
      return;
    }

    const rect = node.getBoundingClientRect();
    setIsInViewport(rect.bottom > 0 && rect.top < window.innerHeight);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInViewport(entry.isIntersecting);
      },
      { rootMargin: "120px 0px", threshold: [0, 0.18, 0.42] }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldUseVideo]);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || !shouldUseVideo || hasError) {
      return;
    }

    if (!isInViewport) {
      video.pause();
      return;
    }

    const playVideo = async () => {
      try {
        await video.play();
      } catch {
        setHasError(true);
        setIsReady(false);
      }
    };

    void playVideo();
  }, [hasError, isInViewport, shouldUseVideo]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden bg-graphite", className)}
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-100"
        style={{ backgroundImage: posterBackground }}
      />

      {shouldUseVideo && !hasError ? (
        <video
          ref={videoRef}
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={posterSrc}
          disablePictureInPicture
          onLoadedMetadata={() => setIsReady(true)}
          onLoadedData={() => setIsReady(true)}
          onCanPlay={() => setIsReady(true)}
          onError={() => {
            setHasError(true);
            setIsReady(false);
          }}
          className={cn(
            "absolute inset-0 h-full w-full scale-[1.025] object-cover",
            "transition-opacity duration-700 ease-out",
            isReady ? "opacity-100" : "opacity-0"
          )}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : null}

      <div className="absolute inset-0 bg-black/38" />
      <div className="absolute inset-0 bg-[linear-gradient(112deg,rgba(4,9,16,0.78)_0%,rgba(7,18,32,0.54)_42%,rgba(12,22,33,0.18)_68%,rgba(6,10,17,0.58)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_52%_42%,transparent_0%,rgba(0,0,0,0.22)_58%,rgba(0,0,0,0.62)_100%)]" />
    </div>
  );
}
