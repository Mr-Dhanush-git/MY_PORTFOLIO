
"use client";

import React, { useEffect, useRef, useState } from "react";

const Customscrollbar = () => {
  const [progress, setProgress] = useState(0);
  const [thumbHeight, setThumbHeight] = useState(0.2);

  const trackRef = useRef(null);
  const thumbRef = useRef(null);

  const dragging = useRef(false);
  const dragOffset = useRef(0);

  useEffect(() => {
    const lenis = window.lenis;

    if (!lenis) return;

    const updateScroll = () => {
      const maxScroll = lenis.limit;

      const height = Math.min(
        1,
        Math.max(0.08, window.innerHeight / (window.innerHeight + maxScroll))
      );

      const currentProgress =
        maxScroll > 0 ? lenis.scroll / maxScroll : 0;

      setThumbHeight(height);
      setProgress(Math.max(0, Math.min(1, currentProgress)));
    };

    lenis.on("scroll", updateScroll);
    window.addEventListener("resize", updateScroll);

    updateScroll();

    return () => {
      lenis.off("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const scrollToPosition = (clientY, offset) => {
    const track = trackRef.current.getBoundingClientRect();

    const maxScroll = window.lenis?.limit ?? 0;

    const thumbPixels = track.height * thumbHeight;
    const availableHeight = track.height - thumbPixels;

    if (availableHeight <= 0) return;

    const position = Math.max(
      0,
      Math.min(
        1,
        (clientY - track.top - offset) / availableHeight
      )
    );

    window.lenis?.scrollTo(position * maxScroll, {
      immediate: true,
    });
  };

  const handlePointerDown = (e) => {
    const thumb = thumbRef.current;

    if (thumb.contains(e.target)) {
      dragging.current = true;

      const thumbRect = thumb.getBoundingClientRect();

      dragOffset.current = e.clientY - thumbRect.top;

      e.currentTarget.setPointerCapture(e.pointerId);
    } else {
      scrollToPosition(
        e.clientY,
        (trackRef.current.getBoundingClientRect().height * thumbHeight) / 2
      );
    }
  };

  const handlePointerMove = (e) => {
    if (!dragging.current) return;

    scrollToPosition(e.clientY, dragOffset.current);
  };

  const handlePointerUp = () => {
    dragging.current = false;
  };

  return (
    <div
      ref={trackRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="fixed top-0 bottom-0 right-0 w-6 z-[90] flex justify-end cursor-pointer"
    >
      {/* Visible track */}
      <div className="relative h-full w-[4px] bg-black/10">

        {/* Scroll thumb */}
        <div
          ref={thumbRef}
          className="absolute top-0 left-0 w-full rounded-full bg-[#333333] cursor-grab active:cursor-grabbing"
          style={{
            height: `${thumbHeight * 100}%`,
            transform: `translateY(${progress * (1 - thumbHeight) * 100}%)`,
            touchAction: "none",
          }}
        />

      </div>
    </div>
  );
};

export default Customscrollbar;
