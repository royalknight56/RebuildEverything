"use client";

import { useState, useRef, useEffect, useCallback, RefObject } from "react";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Indent,
  Outdent,
  Link,
  Image,
  Undo,
  Redo,
  Type,
  Highlighter,
  ChevronDown,
} from "lucide-react";

const FONT_FAMILIES = [
  "Arial",
  "Calibri",
  "Cambria",
  "Comic Sans MS",
  "Courier New",
  "Georgia",
  "Impact",
  "Segoe UI",
  "Tahoma",
  "Times New Roman",
  "Trebuchet MS",
  "Verdana",
];

const FONT_SIZES = [
  "8",
  "9",
  "10",
  "11",
  "12",
  "14",
  "16",
  "18",
  "20",
  "24",
  "28",
  "36",
  "48",
  "72",
];

const TEXT_COLORS = [
  "#000000", "#434343", "#666666", "#999999", "#cccccc",
  "#b80000", "#db3e00", "#fccb00", "#008b02", "#006b76",
  "#1273de", "#004dcf", "#5300eb", "#eb9694", "#fad0c3",
  "#fef3bd", "#c1e1c5", "#bedadc", "#c4def6", "#bed3f3",
  "#d4c4fb",
];

const HIGHLIGHT_COLORS = [
  "#ffff00", "#00ff00", "#00ffff", "#ff00ff", "#0000ff",
  "#ff0000", "#000080", "#008080", "#00ff00", "#800080",
  "#ff6600", "#ffcc00", "#99cc00", "#cc99ff", "#ff99cc",
];

interface ToolbarProps {
  editorRef: RefObject<HTMLDivElement | null>;
}

export default function Toolbar({ editorRef }: ToolbarProps) {
  const [fontFamily, setFontFamily] = useState("Calibri");
  const [fontSize, setFontSize] = useState("11");
  const [showTextColor, setShowTextColor] = useState(false);
  const [showHighlight, setShowHighlight] = useState(false);
  const [textColor, setTextColor] = useState("#000000");
  const [highlightColor, setHighlightColor] = useState("#ffff00");
  const textColorRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        textColorRef.current &&
        !textColorRef.current.contains(e.target as Node)
      ) {
        setShowTextColor(false);
      }
      if (
        highlightRef.current &&
        !highlightRef.current.contains(e.target as Node)
      ) {
        setShowHighlight(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const execCmd = useCallback(
    (command: string, value?: string) => {
      editorRef.current?.focus();
      document.execCommand(command, false, value);
    },
    [editorRef]
  );

  const handleFontFamily = (value: string) => {
    setFontFamily(value);
    execCmd("fontName", value);
  };

  const handleFontSize = (value: string) => {
    setFontSize(value);
    execCmd("fontSize", "7");
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      const container = range.commonAncestorContainer;
      const parent =
        container.nodeType === 3 ? container.parentElement : (container as HTMLElement);
      const fonts = parent?.closest("[contenteditable]")?.querySelectorAll('font[size="7"]');
      fonts?.forEach((el) => {
        (el as HTMLElement).removeAttribute("size");
        (el as HTMLElement).style.fontSize = `${value}pt`;
      });
    }
  };

  const handleTextColor = (color: string) => {
    setTextColor(color);
    setShowTextColor(false);
    execCmd("foreColor", color);
  };

  const handleHighlight = (color: string) => {
    setHighlightColor(color);
    setShowHighlight(false);
    execCmd("hiliteColor", color);
  };

  const handleLink = () => {
    const url = prompt("Enter URL:");
    if (url) execCmd("createLink", url);
  };

  const handleImage = () => {
    const url = prompt("Enter image URL:");
    if (url) execCmd("insertImage", url);
  };

  return (
    <div className="flex items-center gap-0.5 h-10 bg-[var(--word-toolbar-bg)] border-b border-[var(--word-toolbar-border)] px-2 flex-wrap">
      {/* Undo / Redo */}
      <button className="toolbar-btn" onClick={() => execCmd("undo")} title="Undo">
        <Undo size={16} />
      </button>
      <button className="toolbar-btn" onClick={() => execCmd("redo")} title="Redo">
        <Redo size={16} />
      </button>

      <div className="toolbar-separator" />

      {/* Font family */}
      <select
        className="toolbar-select w-36"
        value={fontFamily}
        onChange={(e) => handleFontFamily(e.target.value)}
        title="Font"
      >
        {FONT_FAMILIES.map((f) => (
          <option key={f} value={f} style={{ fontFamily: f }}>
            {f}
          </option>
        ))}
      </select>

      {/* Font size */}
      <select
        className="toolbar-select w-16"
        value={fontSize}
        onChange={(e) => handleFontSize(e.target.value)}
        title="Font Size"
      >
        {FONT_SIZES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <div className="toolbar-separator" />

      {/* Text formatting */}
      <button className="toolbar-btn" onClick={() => execCmd("bold")} title="Bold">
        <Bold size={16} />
      </button>
      <button className="toolbar-btn" onClick={() => execCmd("italic")} title="Italic">
        <Italic size={16} />
      </button>
      <button
        className="toolbar-btn"
        onClick={() => execCmd("underline")}
        title="Underline"
      >
        <Underline size={16} />
      </button>
      <button
        className="toolbar-btn"
        onClick={() => execCmd("strikeThrough")}
        title="Strikethrough"
      >
        <Strikethrough size={16} />
      </button>

      <div className="toolbar-separator" />

      {/* Text color */}
      <div ref={textColorRef} className="relative">
        <button
          className="toolbar-btn flex flex-col items-center gap-0"
          onClick={() => {
            setShowTextColor(!showTextColor);
            setShowHighlight(false);
          }}
          title="Font Color"
        >
          <Type size={14} />
          <div
            className="w-4 h-1 rounded-sm"
            style={{ backgroundColor: textColor }}
          />
        </button>
        {showTextColor && (
          <div className="color-picker-popup">
            <div className="grid grid-cols-5 gap-1">
              {TEXT_COLORS.map((color) => (
                <button
                  key={color}
                  className="color-swatch"
                  style={{ backgroundColor: color }}
                  onClick={() => handleTextColor(color)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Highlight */}
      <div ref={highlightRef} className="relative">
        <button
          className="toolbar-btn flex items-center gap-0"
          onClick={() => {
            setShowHighlight(!showHighlight);
            setShowTextColor(false);
          }}
          title="Highlight Color"
        >
          <Highlighter size={14} />
          <ChevronDown size={10} />
        </button>
        {showHighlight && (
          <div className="color-picker-popup">
            <div className="grid grid-cols-5 gap-1">
              {HIGHLIGHT_COLORS.map((color) => (
                <button
                  key={color}
                  className="color-swatch"
                  style={{ backgroundColor: color }}
                  onClick={() => handleHighlight(color)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="toolbar-separator" />

      {/* Alignment */}
      <button
        className="toolbar-btn"
        onClick={() => execCmd("justifyLeft")}
        title="Align Left"
      >
        <AlignLeft size={16} />
      </button>
      <button
        className="toolbar-btn"
        onClick={() => execCmd("justifyCenter")}
        title="Align Center"
      >
        <AlignCenter size={16} />
      </button>
      <button
        className="toolbar-btn"
        onClick={() => execCmd("justifyRight")}
        title="Align Right"
      >
        <AlignRight size={16} />
      </button>
      <button
        className="toolbar-btn"
        onClick={() => execCmd("justifyFull")}
        title="Justify"
      >
        <AlignJustify size={16} />
      </button>

      <div className="toolbar-separator" />

      {/* Lists */}
      <button
        className="toolbar-btn"
        onClick={() => execCmd("insertUnorderedList")}
        title="Bullet List"
      >
        <List size={16} />
      </button>
      <button
        className="toolbar-btn"
        onClick={() => execCmd("insertOrderedList")}
        title="Numbered List"
      >
        <ListOrdered size={16} />
      </button>

      <div className="toolbar-separator" />

      {/* Indent */}
      <button className="toolbar-btn" onClick={() => execCmd("outdent")} title="Outdent">
        <Outdent size={16} />
      </button>
      <button className="toolbar-btn" onClick={() => execCmd("indent")} title="Indent">
        <Indent size={16} />
      </button>

      <div className="toolbar-separator" />

      {/* Insert */}
      <button className="toolbar-btn" onClick={handleLink} title="Insert Link">
        <Link size={16} />
      </button>
      <button className="toolbar-btn" onClick={handleImage} title="Insert Image">
        <Image size={16} />
      </button>
    </div>
  );
}
