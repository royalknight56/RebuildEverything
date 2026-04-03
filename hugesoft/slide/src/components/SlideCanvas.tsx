"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { Slide, SlideElement as SlideElementType } from "@/lib/types";
import SlideElement from "./SlideElement";

interface SlideCanvasProps {
  slide: Slide;
  selectedElementId: string | null;
  onSelectElement: (id: string | null) => void;
  onUpdateElement: (elementId: string, updates: Partial<SlideElementType>) => void;
  onDeleteElement: (elementId: string) => void;
  onDeselectAll: () => void;
}

export default function SlideCanvas({
  slide,
  selectedElementId,
  onSelectElement,
  onUpdateElement,
  onDeleteElement,
  onDeselectAll,
}: SlideCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [scale, setScale] = useState(1);

  const updateSize = useCallback(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const cw = container.clientWidth - 80;
    const ch = container.clientHeight - 60;

    const slideAspect = 16 / 9;
    let width: number, height: number;

    if (cw / ch > slideAspect) {
      height = ch;
      width = height * slideAspect;
    } else {
      width = cw;
      height = width / slideAspect;
    }

    setCanvasSize({ width, height });
    setScale(width / 960);
  }, []);

  useEffect(() => {
    updateSize();
    const observer = new ResizeObserver(updateSize);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [updateSize]);

  const handleCanvasClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        onDeselectAll();
      }
    },
    [onDeselectAll]
  );

  return (
    <div
      ref={containerRef}
      className="flex-1 flex items-center justify-center overflow-hidden"
      style={{ background: "var(--canvas-bg)" }}
    >
      <div
        className="slide-canvas relative bg-white shadow-lg"
        style={{
          width: canvasSize.width,
          height: canvasSize.height,
          background: slide.background,
        }}
        onClick={handleCanvasClick}
      >
        {slide.elements.map((element) => (
          <SlideElement
            key={element.id}
            element={element}
            isSelected={element.id === selectedElementId}
            scale={scale}
            onSelect={() => onSelectElement(element.id)}
            onUpdate={(updates) => onUpdateElement(element.id, updates)}
            onDelete={() => onDeleteElement(element.id)}
          />
        ))}
      </div>
    </div>
  );
}
