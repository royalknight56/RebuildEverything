"use client";

import { Plus } from "lucide-react";

interface SheetTabsProps {
  sheets: string[];
  activeSheet: number;
  onSelect: (index: number) => void;
  onAdd: () => void;
}

export default function SheetTabs({ sheets, activeSheet, onSelect, onAdd }: SheetTabsProps) {
  return (
    <div className="flex items-center h-8 bg-[#e8e8e8] border-t border-gray-300 select-none">
      {/* Navigation arrows area */}
      <div className="flex items-center px-1 gap-0.5 border-r border-gray-300 h-full">
        <button
          className="p-1 rounded hover:bg-gray-300 transition-colors"
          onClick={onAdd}
          title="Add Sheet"
        >
          <Plus className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      {/* Sheet tabs */}
      <div className="flex items-end h-full overflow-x-auto">
        {sheets.map((name, i) => (
          <button
            key={i}
            className={`px-4 py-1 text-[12px] border-r border-gray-300 transition-colors whitespace-nowrap ${
              activeSheet === i
                ? "bg-white text-gray-800 font-medium border-t-2 border-t-[#217346] h-full"
                : "bg-[#e8e8e8] text-gray-600 hover:bg-[#d8d8d8] h-[calc(100%-2px)]"
            }`}
            onClick={() => onSelect(i)}
          >
            {name}
          </button>
        ))}
      </div>

      {/* Status bar area */}
      <div className="flex-1" />
      <div className="px-3 text-[11px] text-gray-500 flex items-center gap-4">
        <span>Ready</span>
      </div>
    </div>
  );
}
