"use client";

import { useState, useRef, useEffect } from "react";
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Type,
  Square,
  Circle,
  Triangle,
  ImagePlus,
  PlusSquare,
} from "lucide-react";
import { SlideElement } from "@/lib/types";

interface ToolbarProps {
  selectedElement: SlideElement | null;
  onUpdateElement: (updates: Partial<SlideElement>) => void;
  onAddTextBox: () => void;
  onAddShape: (type: "rectangle" | "circle" | "triangle") => void;
  onAddImage: () => void;
  onAddSlide: () => void;
}

const FONT_FAMILIES = [
  "Segoe UI",
  "Arial",
  "Times New Roman",
  "Georgia",
  "Verdana",
  "Courier New",
  "Comic Sans MS",
  "Impact",
  "Trebuchet MS",
  "Palatino Linotype",
];

const FONT_SIZES = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 44, 48, 54, 60, 72, 96];

export default function Toolbar({
  selectedElement,
  onUpdateElement,
  onAddTextBox,
  onAddShape,
  onAddImage,
  onAddSlide,
}: ToolbarProps) {
  const [shapeMenuOpen, setShapeMenuOpen] = useState(false);
  const shapeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (shapeRef.current && !shapeRef.current.contains(e.target as Node)) {
        setShapeMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const isText = selectedElement?.type === "text";

  return (
    <div
      className="flex items-center h-10 px-3 gap-1 border-b border-gray-300 shrink-0 flex-wrap"
      style={{ background: "var(--toolbar-bg)" }}
    >
      {/* Font family */}
      <select
        className="toolbar-select w-32"
        value={selectedElement?.fontFamily ?? "Segoe UI"}
        onChange={(e) => onUpdateElement({ fontFamily: e.target.value })}
        disabled={!isText}
      >
        {FONT_FAMILIES.map((f) => (
          <option key={f} value={f}>
            {f}
          </option>
        ))}
      </select>

      {/* Font size */}
      <select
        className="toolbar-select w-16"
        value={selectedElement?.fontSize ?? 20}
        onChange={(e) =>
          onUpdateElement({ fontSize: parseInt(e.target.value, 10) })
        }
        disabled={!isText}
      >
        {FONT_SIZES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* Bold */}
      <button
        className={`toolbar-btn ${selectedElement?.bold ? "active" : ""}`}
        onClick={() => onUpdateElement({ bold: !selectedElement?.bold })}
        disabled={!isText}
        title="Bold"
      >
        <Bold size={16} />
      </button>

      {/* Italic */}
      <button
        className={`toolbar-btn ${selectedElement?.italic ? "active" : ""}`}
        onClick={() => onUpdateElement({ italic: !selectedElement?.italic })}
        disabled={!isText}
        title="Italic"
      >
        <Italic size={16} />
      </button>

      {/* Underline */}
      <button
        className={`toolbar-btn ${selectedElement?.underline ? "active" : ""}`}
        onClick={() =>
          onUpdateElement({ underline: !selectedElement?.underline })
        }
        disabled={!isText}
        title="Underline"
      >
        <Underline size={16} />
      </button>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* Text color */}
      <div className="relative flex items-center">
        <input
          type="color"
          className="w-7 h-7 cursor-pointer"
          value={selectedElement?.color ?? "#333333"}
          onChange={(e) => onUpdateElement({ color: e.target.value })}
          disabled={!isText}
          title="Text Color"
        />
      </div>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* Alignment */}
      <button
        className={`toolbar-btn ${selectedElement?.align === "left" ? "active" : ""}`}
        onClick={() => onUpdateElement({ align: "left" })}
        disabled={!isText}
        title="Align Left"
      >
        <AlignLeft size={16} />
      </button>
      <button
        className={`toolbar-btn ${selectedElement?.align === "center" ? "active" : ""}`}
        onClick={() => onUpdateElement({ align: "center" })}
        disabled={!isText}
        title="Align Center"
      >
        <AlignCenter size={16} />
      </button>
      <button
        className={`toolbar-btn ${selectedElement?.align === "right" ? "active" : ""}`}
        onClick={() => onUpdateElement({ align: "right" })}
        disabled={!isText}
        title="Align Right"
      >
        <AlignRight size={16} />
      </button>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* Insert text box */}
      <button className="toolbar-btn" onClick={onAddTextBox} title="Insert Text Box">
        <Type size={16} />
      </button>

      {/* Insert shape */}
      <div ref={shapeRef} className="relative">
        <button
          className="toolbar-btn"
          onClick={() => setShapeMenuOpen(!shapeMenuOpen)}
          title="Insert Shape"
        >
          <Square size={16} />
        </button>
        {shapeMenuOpen && (
          <div className="absolute top-full left-0 bg-white border border-gray-200 rounded shadow-lg py-1 z-50">
            <button
              className="dropdown-item flex items-center gap-2 w-full"
              onClick={() => {
                onAddShape("rectangle");
                setShapeMenuOpen(false);
              }}
            >
              <Square size={14} /> Rectangle
            </button>
            <button
              className="dropdown-item flex items-center gap-2 w-full"
              onClick={() => {
                onAddShape("circle");
                setShapeMenuOpen(false);
              }}
            >
              <Circle size={14} /> Circle
            </button>
            <button
              className="dropdown-item flex items-center gap-2 w-full"
              onClick={() => {
                onAddShape("triangle");
                setShapeMenuOpen(false);
              }}
            >
              <Triangle size={14} /> Triangle
            </button>
          </div>
        )}
      </div>

      {/* Insert image */}
      <button className="toolbar-btn" onClick={onAddImage} title="Insert Image">
        <ImagePlus size={16} />
      </button>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* New slide */}
      <button
        className="toolbar-btn"
        onClick={onAddSlide}
        title="New Slide"
      >
        <PlusSquare size={16} />
      </button>
    </div>
  );
}
