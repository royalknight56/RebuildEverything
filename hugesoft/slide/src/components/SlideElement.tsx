"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { SlideElement as SlideElementType } from "@/lib/types";

interface SlideElementProps {
  element: SlideElementType;
  isSelected: boolean;
  scale: number;
  onSelect: () => void;
  onUpdate: (updates: Partial<SlideElementType>) => void;
  onDelete: () => void;
}

export default function SlideElement({
  element,
  isSelected,
  scale,
  onSelect,
  onUpdate,
  onDelete,
}: SlideElementProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeHandle, setResizeHandle] = useState("");
  const dragStart = useRef({ x: 0, y: 0, elX: 0, elY: 0 });
  const resizeStart = useRef({
    x: 0,
    y: 0,
    elX: 0,
    elY: 0,
    elW: 0,
    elH: 0,
  });
  const editRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (isEditing) return;
      e.stopPropagation();
      onSelect();
      setIsDragging(true);
      dragStart.current = {
        x: e.clientX,
        y: e.clientY,
        elX: element.x,
        elY: element.y,
      };
    },
    [isEditing, onSelect, element.x, element.y]
  );

  const handleResizeMouseDown = useCallback(
    (e: React.MouseEvent, handle: string) => {
      e.stopPropagation();
      e.preventDefault();
      setIsResizing(true);
      setResizeHandle(handle);
      resizeStart.current = {
        x: e.clientX,
        y: e.clientY,
        elX: element.x,
        elY: element.y,
        elW: element.width,
        elH: element.height,
      };
    },
    [element.x, element.y, element.width, element.height]
  );

  useEffect(() => {
    if (!isDragging && !isResizing) return;

    const parentEl = document.querySelector(".slide-canvas") as HTMLElement;
    if (!parentEl) return;
    const parentRect = parentEl.getBoundingClientRect();

    function handleMouseMove(e: MouseEvent) {
      if (isDragging) {
        const dx = ((e.clientX - dragStart.current.x) / parentRect.width) * 100;
        const dy = ((e.clientY - dragStart.current.y) / parentRect.height) * 100;
        let newX = dragStart.current.elX + dx;
        let newY = dragStart.current.elY + dy;
        newX = Math.max(-element.width / 2, Math.min(100 - element.width / 2, newX));
        newY = Math.max(-element.height / 2, Math.min(100 - element.height / 2, newY));
        onUpdate({ x: newX, y: newY });
      }
      if (isResizing) {
        const dx = ((e.clientX - resizeStart.current.x) / parentRect.width) * 100;
        const dy = ((e.clientY - resizeStart.current.y) / parentRect.height) * 100;
        const s = resizeStart.current;
        let newX = s.elX;
        let newY = s.elY;
        let newW = s.elW;
        let newH = s.elH;

        if (resizeHandle.includes("r")) {
          newW = Math.max(5, s.elW + dx);
        }
        if (resizeHandle.includes("l")) {
          newW = Math.max(5, s.elW - dx);
          newX = s.elX + (s.elW - newW);
        }
        if (resizeHandle.includes("b")) {
          newH = Math.max(3, s.elH + dy);
        }
        if (resizeHandle.includes("t")) {
          newH = Math.max(3, s.elH - dy);
          newY = s.elY + (s.elH - newH);
        }

        onUpdate({ x: newX, y: newY, width: newW, height: newH });
      }
    }

    function handleMouseUp() {
      setIsDragging(false);
      setIsResizing(false);
    }

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, isResizing, resizeHandle, element.width, element.height, onUpdate]);

  const handleDoubleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (element.type === "text") {
        setIsEditing(true);
        setTimeout(() => {
          if (editRef.current) {
            editRef.current.focus();
            const sel = window.getSelection();
            const range = document.createRange();
            range.selectNodeContents(editRef.current);
            sel?.removeAllRanges();
            sel?.addRange(range);
          }
        }, 0);
      }
    },
    [element.type]
  );

  const handleBlur = useCallback(() => {
    setIsEditing(false);
    if (editRef.current) {
      onUpdate({ content: editRef.current.textContent ?? "" });
    }
  }, [onUpdate]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!isEditing && (e.key === "Delete" || e.key === "Backspace")) {
        e.preventDefault();
        onDelete();
      }
    },
    [isEditing, onDelete]
  );

  const renderContent = () => {
    if (element.type === "text") {
      return (
        <div
          ref={editRef}
          className="w-full h-full outline-none"
          style={{
            fontSize: `${element.fontSize ?? 20}px`,
            fontFamily: element.fontFamily ?? "Segoe UI",
            fontWeight: element.bold ? "bold" : "normal",
            fontStyle: element.italic ? "italic" : "normal",
            textDecoration: element.underline ? "underline" : "none",
            color: element.color ?? "#333333",
            textAlign: element.align ?? "left",
            lineHeight: 1.3,
            padding: "4px 8px",
            cursor: isEditing ? "text" : "move",
            wordBreak: "break-word",
            whiteSpace: "pre-wrap",
          }}
          contentEditable={isEditing}
          suppressContentEditableWarning
          onBlur={handleBlur}
        >
          {element.content}
        </div>
      );
    }

    if (element.type === "shape") {
      if (element.shapeType === "rectangle") {
        return (
          <div
            className="w-full h-full"
            style={{
              backgroundColor: element.backgroundColor ?? "#4285f4",
              cursor: "move",
            }}
          />
        );
      }
      if (element.shapeType === "circle") {
        return (
          <div
            className="w-full h-full rounded-full"
            style={{
              backgroundColor: element.backgroundColor ?? "#ea4335",
              cursor: "move",
            }}
          />
        );
      }
      if (element.shapeType === "triangle") {
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            style={{ cursor: "move" }}
          >
            <polygon
              points="50,5 95,95 5,95"
              fill={element.backgroundColor ?? "#fbbc04"}
            />
          </svg>
        );
      }
    }

    if (element.type === "image") {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={element.content}
          alt=""
          className="w-full h-full object-contain"
          style={{ cursor: "move" }}
          draggable={false}
        />
      );
    }

    return null;
  };

  return (
    <div
      className={`absolute ${isSelected ? "element-selected" : ""}`}
      style={{
        left: `${element.x}%`,
        top: `${element.y}%`,
        width: `${element.width}%`,
        height: `${element.height}%`,
        zIndex: isSelected ? 10 : 1,
      }}
      onMouseDown={handleMouseDown}
      onDoubleClick={handleDoubleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {renderContent()}
      {isSelected && !isEditing && (
        <>
          <div className="resize-handle tl" onMouseDown={(e) => handleResizeMouseDown(e, "tl")} />
          <div className="resize-handle tr" onMouseDown={(e) => handleResizeMouseDown(e, "tr")} />
          <div className="resize-handle bl" onMouseDown={(e) => handleResizeMouseDown(e, "bl")} />
          <div className="resize-handle br" onMouseDown={(e) => handleResizeMouseDown(e, "br")} />
          <div className="resize-handle tm" onMouseDown={(e) => handleResizeMouseDown(e, "t")} />
          <div className="resize-handle bm" onMouseDown={(e) => handleResizeMouseDown(e, "b")} />
          <div className="resize-handle ml" onMouseDown={(e) => handleResizeMouseDown(e, "l")} />
          <div className="resize-handle mr" onMouseDown={(e) => handleResizeMouseDown(e, "r")} />
        </>
      )}
    </div>
  );
}
