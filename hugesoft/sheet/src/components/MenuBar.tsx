"use client";

import { useState, useRef, useEffect } from "react";

const menus = [
  {
    label: "File",
    items: ["New", "Open", "Save", "Save As", "---", "Print", "---", "Close"],
  },
  {
    label: "Edit",
    items: ["Undo", "Redo", "---", "Cut", "Copy", "Paste", "---", "Find & Replace"],
  },
  {
    label: "View",
    items: ["Formula Bar", "Gridlines", "Headers", "---", "Zoom In", "Zoom Out"],
  },
  {
    label: "Insert",
    items: ["Rows Above", "Rows Below", "Columns Left", "Columns Right", "---", "Chart", "Function"],
  },
  {
    label: "Format",
    items: ["Number", "Alignment", "Font", "---", "Column Width", "Row Height", "---", "Conditional Formatting"],
  },
  {
    label: "Data",
    items: ["Sort A→Z", "Sort Z→A", "---", "Filter", "---", "Data Validation"],
  },
  {
    label: "Tools",
    items: ["Spelling", "---", "Macros", "---", "Options"],
  },
  {
    label: "Help",
    items: ["About Hugesoft Sheet", "---", "Keyboard Shortcuts"],
  },
];

export default function MenuBar() {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const menuBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuBarRef.current && !menuBarRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={menuBarRef}
      className="flex items-center h-8 bg-[#217346] text-white text-[13px] select-none px-1"
    >
      <div className="flex items-center gap-0.5 mr-4 px-2 font-semibold tracking-wide">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mr-1.5">
          <rect x="1" y="1" width="14" height="14" rx="2" fill="white" />
          <rect x="3" y="4" width="4" height="1.5" rx="0.5" fill="#217346" />
          <rect x="3" y="7" width="10" height="1.5" rx="0.5" fill="#217346" />
          <rect x="3" y="10" width="7" height="1.5" rx="0.5" fill="#217346" />
        </svg>
        Sheet
      </div>

      {menus.map((menu, i) => (
        <div key={menu.label} className="relative">
          <button
            className={`px-3 py-1 rounded-sm hover:bg-white/20 transition-colors ${
              openMenu === i ? "bg-white/25" : ""
            }`}
            onClick={() => setOpenMenu(openMenu === i ? null : i)}
            onMouseEnter={() => {
              if (openMenu !== null) setOpenMenu(i);
            }}
          >
            {menu.label}
          </button>

          {openMenu === i && (
            <div className="absolute top-full left-0 mt-0.5 bg-white text-gray-800 rounded shadow-lg border border-gray-200 py-1 min-w-[200px] z-50">
              {menu.items.map((item, j) =>
                item === "---" ? (
                  <div key={j} className="border-t border-gray-200 my-1" />
                ) : (
                  <button
                    key={j}
                    className="w-full text-left px-4 py-1.5 hover:bg-[#e8f0fe] text-[13px] transition-colors"
                    onClick={() => setOpenMenu(null)}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
