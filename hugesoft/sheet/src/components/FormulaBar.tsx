"use client";

import { ChevronDown } from "lucide-react";

interface FormulaBarProps {
  cellRef: string;
  value: string;
  onChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}

export default function FormulaBar({ cellRef, value, onChange, onKeyDown }: FormulaBarProps) {
  return (
    <div className="flex items-center h-8 bg-white border-b border-gray-300">
      {/* Cell Reference */}
      <div className="flex items-center min-w-[80px] border-r border-gray-300 h-full">
        <input
          className="w-full h-full px-2 text-[13px] text-center font-medium bg-white outline-none"
          value={cellRef}
          readOnly
        />
        <ChevronDown className="w-3 h-3 text-gray-400 mr-1 shrink-0" />
      </div>

      {/* fx label */}
      <div className="px-2 text-gray-400 text-[13px] italic font-serif border-r border-gray-300 h-full flex items-center select-none">
        <span>fx</span>
      </div>

      {/* Formula/Value Input */}
      <input
        className="flex-1 h-full px-2 text-[13px] outline-none"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder=""
      />
    </div>
  );
}
