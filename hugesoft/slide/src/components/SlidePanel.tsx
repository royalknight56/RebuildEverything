"use client";

import { useState, useCallback } from "react";
import { Slide } from "@/lib/types";
import { Plus } from "lucide-react";

interface SlidePanelProps {
  slides: Slide[];
  currentSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onDeleteSlide: (index: number) => void;
  onDuplicateSlide: (index: number) => void;
  onAddSlide: () => void;
}

export default function SlidePanel({
  slides,
  currentSlideIndex,
  onSelectSlide,
  onDeleteSlide,
  onDuplicateSlide,
  onAddSlide,
}: SlidePanelProps) {
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    index: number;
  } | null>(null);

  const handleContextMenu = useCallback(
    (e: React.MouseEvent, index: number) => {
      e.preventDefault();
      setContextMenu({ x: e.clientX, y: e.clientY, index });
    },
    []
  );

  const closeContextMenu = useCallback(() => setContextMenu(null), []);

  return (
    <>
      <div
        className="w-[200px] shrink-0 border-r border-gray-300 flex flex-col overflow-hidden"
        style={{ background: "var(--panel-bg)" }}
        onClick={closeContextMenu}
      >
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`slide-thumbnail cursor-pointer rounded border-2 bg-white overflow-hidden ${
                index === currentSlideIndex ? "active" : "border-transparent"
              }`}
              onClick={() => onSelectSlide(index)}
              onContextMenu={(e) => handleContextMenu(e, index)}
            >
              <div className="flex items-center gap-2 px-1 pt-1">
                <span className="text-[10px] text-gray-400 w-4 text-right shrink-0">
                  {index + 1}
                </span>
                <div
                  className="w-full aspect-video bg-white relative overflow-hidden"
                  style={{ background: slide.background }}
                >
                  {slide.elements.map((el) => (
                    <div
                      key={el.id}
                      className="absolute overflow-hidden"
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
                            fontSize: `${(el.fontSize ?? 20) * 0.12}px`,
                            fontWeight: el.bold ? "bold" : "normal",
                            fontStyle: el.italic ? "italic" : "normal",
                            textAlign: el.align ?? "left",
                            color: el.color ?? "#333",
                            fontFamily: el.fontFamily,
                            lineHeight: 1.2,
                            overflow: "hidden",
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
                              style={{
                                backgroundColor: el.backgroundColor ?? "#4285f4",
                              }}
                            />
                          )}
                          {el.shapeType === "circle" && (
                            <div
                              className="w-full h-full rounded-full"
                              style={{
                                backgroundColor: el.backgroundColor ?? "#ea4335",
                              }}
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
              </div>
              <div className="h-1" />
            </div>
          ))}
        </div>
        <button
          className="flex items-center justify-center gap-1 py-2 text-sm text-gray-600 hover:bg-gray-200 border-t border-gray-300 transition-colors"
          onClick={onAddSlide}
        >
          <Plus size={14} />
          New Slide
        </button>
      </div>

      {contextMenu && (
        <>
          <div
            className="fixed inset-0 z-[999]"
            onClick={closeContextMenu}
            onContextMenu={(e) => {
              e.preventDefault();
              closeContextMenu();
            }}
          />
          <div
            className="context-menu"
            style={{ left: contextMenu.x, top: contextMenu.y, zIndex: 1000 }}
          >
            <button
              className="context-menu-item w-full text-left"
              onClick={() => {
                onDuplicateSlide(contextMenu.index);
                closeContextMenu();
              }}
            >
              Duplicate Slide
            </button>
            <div className="context-menu-divider" />
            <button
              className="context-menu-item w-full text-left text-red-600"
              onClick={() => {
                onDeleteSlide(contextMenu.index);
                closeContextMenu();
              }}
              disabled={slides.length <= 1}
            >
              Delete Slide
            </button>
          </div>
        </>
      )}
    </>
  );
}
