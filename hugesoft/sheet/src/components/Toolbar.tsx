"use client";

import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  WrapText,
  PaintBucket,
  Type,
  Merge,
  DollarSign,
  Percent,
  Grid3X3,
  ChevronDown,
} from "lucide-react";
import type { CellData } from "@/lib/formulas";

interface ToolbarProps {
  selectedCell: CellData | null;
  onFormatChange: (key: keyof CellData, value: unknown) => void;
}

const fontFamilies = [
  "Segoe UI",
  "Arial",
  "Calibri",
  "Times New Roman",
  "Courier New",
  "Georgia",
  "Verdana",
  "Helvetica",
];

const fontSizes = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 36, 48, 72];

function ToolButton({
  active,
  onClick,
  children,
  title,
}: {
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  title?: string;
}) {
  return (
    <button
      className={`p-1.5 rounded hover:bg-gray-200 transition-colors ${
        active ? "bg-gray-200 text-[#217346]" : "text-gray-600"
      }`}
      onClick={onClick}
      title={title}
    >
      {children}
    </button>
  );
}

function Separator() {
  return <div className="w-px h-6 bg-gray-300 mx-1" />;
}

export default function Toolbar({ selectedCell, onFormatChange }: ToolbarProps) {
  const cell = selectedCell;

  return (
    <div className="flex items-center gap-0.5 px-2 h-10 bg-[#f3f3f3] border-b border-gray-300 overflow-x-auto">
      {/* Font Family */}
      <div className="relative">
        <select
          className="h-7 pl-2 pr-6 border border-gray-300 rounded text-[12px] bg-white appearance-none cursor-pointer min-w-[120px]"
          value={cell?.fontFamily || "Segoe UI"}
          onChange={(e) => onFormatChange("fontFamily", e.target.value)}
        >
          {fontFamilies.map((f) => (
            <option key={f} value={f} style={{ fontFamily: f }}>
              {f}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
      </div>

      {/* Font Size */}
      <div className="relative ml-1">
        <select
          className="h-7 pl-2 pr-5 border border-gray-300 rounded text-[12px] bg-white appearance-none cursor-pointer w-[60px]"
          value={cell?.fontSize || 11}
          onChange={(e) => onFormatChange("fontSize", parseInt(e.target.value))}
        >
          {fontSizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
      </div>

      <Separator />

      {/* Bold, Italic, Underline, Strikethrough */}
      <ToolButton
        active={cell?.bold}
        onClick={() => onFormatChange("bold", !cell?.bold)}
        title="Bold"
      >
        <Bold className="w-4 h-4" />
      </ToolButton>
      <ToolButton
        active={cell?.italic}
        onClick={() => onFormatChange("italic", !cell?.italic)}
        title="Italic"
      >
        <Italic className="w-4 h-4" />
      </ToolButton>
      <ToolButton
        active={cell?.underline}
        onClick={() => onFormatChange("underline", !cell?.underline)}
        title="Underline"
      >
        <Underline className="w-4 h-4" />
      </ToolButton>
      <ToolButton
        active={cell?.strikethrough}
        onClick={() => onFormatChange("strikethrough", !cell?.strikethrough)}
        title="Strikethrough"
      >
        <Strikethrough className="w-4 h-4" />
      </ToolButton>

      <Separator />

      {/* Text Color */}
      <div className="relative">
        <ToolButton title="Text Color">
          <Type className="w-4 h-4" />
        </ToolButton>
        <input
          type="color"
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          value={cell?.textColor || "#000000"}
          onChange={(e) => onFormatChange("textColor", e.target.value)}
          title="Text Color"
        />
        <div
          className="absolute bottom-0.5 left-1.5 right-1.5 h-[3px] rounded"
          style={{ backgroundColor: cell?.textColor || "#000000" }}
        />
      </div>

      {/* Fill Color */}
      <div className="relative">
        <ToolButton title="Fill Color">
          <PaintBucket className="w-4 h-4" />
        </ToolButton>
        <input
          type="color"
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          value={cell?.fillColor || "#ffffff"}
          onChange={(e) => onFormatChange("fillColor", e.target.value)}
          title="Fill Color"
        />
        <div
          className="absolute bottom-0.5 left-1.5 right-1.5 h-[3px] rounded"
          style={{ backgroundColor: cell?.fillColor || "#ffffff", border: "0.5px solid #ccc" }}
        />
      </div>

      <Separator />

      {/* Borders */}
      <ToolButton title="Borders">
        <Grid3X3 className="w-4 h-4" />
      </ToolButton>

      <Separator />

      {/* Alignment */}
      <ToolButton
        active={cell?.align === "left"}
        onClick={() => onFormatChange("align", "left")}
        title="Align Left"
      >
        <AlignLeft className="w-4 h-4" />
      </ToolButton>
      <ToolButton
        active={cell?.align === "center"}
        onClick={() => onFormatChange("align", "center")}
        title="Align Center"
      >
        <AlignCenter className="w-4 h-4" />
      </ToolButton>
      <ToolButton
        active={cell?.align === "right"}
        onClick={() => onFormatChange("align", "right")}
        title="Align Right"
      >
        <AlignRight className="w-4 h-4" />
      </ToolButton>

      <Separator />

      {/* Text Wrapping */}
      <ToolButton title="Text Wrapping">
        <WrapText className="w-4 h-4" />
      </ToolButton>

      {/* Merge Cells */}
      <ToolButton title="Merge Cells">
        <Merge className="w-4 h-4" />
      </ToolButton>

      <Separator />

      {/* Number Formats */}
      <ToolButton title="Currency Format">
        <DollarSign className="w-4 h-4" />
      </ToolButton>
      <ToolButton title="Percent Format">
        <Percent className="w-4 h-4" />
      </ToolButton>
      <button
        className="px-1.5 py-1 rounded hover:bg-gray-200 text-gray-600 text-[11px] font-mono"
        title="Decrease Decimal"
      >
        .0
      </button>
      <button
        className="px-1.5 py-1 rounded hover:bg-gray-200 text-gray-600 text-[11px] font-mono"
        title="Increase Decimal"
      >
        .00
      </button>
    </div>
  );
}
