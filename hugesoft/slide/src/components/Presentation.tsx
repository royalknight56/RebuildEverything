"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Slide } from "@/lib/types";

interface PresentationProps {
  slides: Slide[];
  initialSlide: number;
  onExit: () => void;
}

export default function Presentation({
  slides,
  initialSlide,
  onExit,
}: PresentationProps) {
  const [currentIndex, setCurrentIndex] = useState(initialSlide);
  const containerRef = useRef<HTMLDivElement>(null);
  const [slideSize, setSlideSize] = useState({ width: 0, height: 0 });

  const updateSize = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const aspect = 16 / 9;

    if (w / h > aspect) {
      setSlideSize({ width: h * aspect, height: h });
    } else {
      setSlideSize({ width: w, height: w / aspect });
    }
  }, []);

  useEffect(() => {
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [updateSize]);

  useEffect(() => {
    const el = containerRef.current;
    if (el && el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((i) => Math.min(i + 1, slides.length - 1));
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setCurrentIndex((i) => Math.max(i - 1, 0));
  }, []);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        onExit();
      } else if (e.key === "ArrowRight" || e.key === " ") {
        goNext();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      }
    }

    function handleFullscreenChange() {
      if (!document.fullscreenElement) {
        onExit();
      }
    }

    document.addEventListener("keydown", handleKey);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [onExit, goNext, goPrev]);

  const currentSlide = slides[currentIndex];
  const scaleFactor = slideSize.width / 960;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-black z-[9999] flex items-center justify-center presentation-mode cursor-none"
      onClick={goNext}
    >
      <div
        className="relative bg-white"
        style={{
          width: slideSize.width,
          height: slideSize.height,
          background: currentSlide.background,
        }}
      >
        {currentSlide.elements.map((el) => (
          <div
            key={el.id}
            className="absolute"
            style={{
              left: `${el.x}%`,
              top: `${el.y}%`,
              width: `${el.width}%`,
              height: `${el.height}%`,
            }}
          >
            {el.type === "text" && (
              <div
                className="w-full h-full"
                style={{
                  fontSize: `${(el.fontSize ?? 20) * scaleFactor}px`,
                  fontFamily: el.fontFamily ?? "Segoe UI",
                  fontWeight: el.bold ? "bold" : "normal",
                  fontStyle: el.italic ? "italic" : "normal",
                  textDecoration: el.underline ? "underline" : "none",
                  color: el.color ?? "#333333",
                  textAlign: el.align ?? "left",
                  lineHeight: 1.3,
                  padding: `${4 * scaleFactor}px ${8 * scaleFactor}px`,
                  wordBreak: "break-word",
                  whiteSpace: "pre-wrap",
                }}
              >
                {el.content}
              </div>
            )}
            {el.type === "shape" && (
              <div className="w-full h-full flex items-center justify-center">
                {el.shapeType === "rectangle" && (
                  <div
                    className="w-full h-full"
                    style={{ backgroundColor: el.backgroundColor ?? "#4285f4" }}
                  />
                )}
                {el.shapeType === "circle" && (
                  <div
                    className="w-full h-full rounded-full"
                    style={{ backgroundColor: el.backgroundColor ?? "#ea4335" }}
                  />
                )}
                {el.shapeType === "triangle" && (
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <polygon
                      points="50,5 95,95 5,95"
                      fill={el.backgroundColor ?? "#fbbc04"}
                    />
                  </svg>
                )}
              </div>
            )}
            {el.type === "image" && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={el.content}
                alt=""
                className="w-full h-full object-contain"
              />
            )}
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 right-4 text-white/50 text-sm select-none pointer-events-none">
        {currentIndex + 1} / {slides.length}
      </div>
    </div>
  );
}
