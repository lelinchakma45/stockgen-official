"use client";

import { useEffect, useRef } from "react";

export default function Lottie({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let anim: { destroy: () => void } | undefined;
    let cancelled = false;
    import("lottie-web").then((mod) => {
      if (cancelled || !ref.current) return;
      const lottie = mod.default;
      anim = lottie.loadAnimation({
        container: ref.current,
        renderer: "svg",
        loop: true,
        autoplay: true,
        path: src,
      });
    });
    return () => {
      cancelled = true;
      anim?.destroy();
    };
  }, [src]);

  return <div ref={ref} className={className} />;
}
