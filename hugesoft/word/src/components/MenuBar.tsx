"use client";

import { useState, useRef, useEffect } from "react";

interface MenuItem {
  label: string;
  shortcut?: string;
  divider?: boolean;
  disabled?: boolean;
}

interface Menu {
  label: string;
  items: MenuItem[];
}

const menus: Menu[] = [
  {
    label: "File",
    items: [
      { label: "New", shortcut: "Ctrl+N" },
      { label: "Open", shortcut: "Ctrl+O" },
      { label: "Save", shortcut: "Ctrl+S" },
      { label: "Save As...", shortcut: "Ctrl+Shift+S" },
      { label: "", divider: true },
      { label: "Print", shortcut: "Ctrl+P" },
      { label: "", divider: true },
      { label: "Close" },
    ],
  },
  {
    label: "Edit",
    items: [
      { label: "Undo", shortcut: "Ctrl+Z" },
      { label: "Redo", shortcut: "Ctrl+Y" },
      { label: "", divider: true },
      { label: "Cut", shortcut: "Ctrl+X" },
      { label: "Copy", shortcut: "Ctrl+C" },
      { label: "Paste", shortcut: "Ctrl+V" },
      { label: "", divider: true },
      { label: "Select All", shortcut: "Ctrl+A" },
      { label: "Find", shortcut: "Ctrl+F" },
      { label: "Replace", shortcut: "Ctrl+H" },
    ],
  },
  {
    label: "View",
    items: [
      { label: "Print Layout" },
      { label: "Web Layout" },
      { label: "Outline" },
      { label: "", divider: true },
      { label: "Zoom In", shortcut: "Ctrl+=" },
      { label: "Zoom Out", shortcut: "Ctrl+-" },
      { label: "100%", shortcut: "Ctrl+0" },
      { label: "", divider: true },
      { label: "Ruler" },
      { label: "Gridlines" },
    ],
  },
  {
    label: "Insert",
    items: [
      { label: "Table" },
      { label: "Picture" },
      { label: "Link", shortcut: "Ctrl+K" },
      { label: "", divider: true },
      { label: "Header" },
      { label: "Footer" },
      { label: "Page Number" },
      { label: "", divider: true },
      { label: "Page Break" },
      { label: "Horizontal Line" },
    ],
  },
  {
    label: "Format",
    items: [
      { label: "Bold", shortcut: "Ctrl+B" },
      { label: "Italic", shortcut: "Ctrl+I" },
      { label: "Underline", shortcut: "Ctrl+U" },
      { label: "", divider: true },
      { label: "Font..." },
      { label: "Paragraph..." },
      { label: "", divider: true },
      { label: "Bullets & Numbering" },
      { label: "Columns" },
    ],
  },
  {
    label: "Tools",
    items: [
      { label: "Spelling & Grammar" },
      { label: "Word Count" },
      { label: "", divider: true },
      { label: "Language" },
      { label: "AutoCorrect Options..." },
    ],
  },
  {
    label: "Help",
    items: [
      { label: "About Hugesoft Word" },
      { label: "Keyboard Shortcuts" },
      { label: "", divider: true },
      { label: "Send Feedback" },
    ],
  },
];

export default function MenuBar() {
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const menuBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        menuBarRef.current &&
        !menuBarRef.current.contains(e.target as Node)
      ) {
        setActiveMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={menuBarRef}
      className="flex items-center h-8 bg-[var(--word-toolbar-bg)] border-b border-[var(--word-toolbar-border)] px-1"
    >
      {menus.map((menu, idx) => (
        <div key={menu.label} className="relative">
          <div
            className={`menu-item ${activeMenu === idx ? "active" : ""}`}
            onClick={() => setActiveMenu(activeMenu === idx ? null : idx)}
            onMouseEnter={() => {
              if (activeMenu !== null) setActiveMenu(idx);
            }}
          >
            {menu.label}
          </div>
          {activeMenu === idx && (
            <div className="menu-dropdown">
              {menu.items.map((item, itemIdx) =>
                item.divider ? (
                  <div key={`divider-${itemIdx}`} className="menu-dropdown-divider" />
                ) : (
                  <div
                    key={item.label}
                    className={`menu-dropdown-item ${item.disabled ? "opacity-40 pointer-events-none" : ""}`}
                    onClick={() => setActiveMenu(null)}
                  >
                    <span>{item.label}</span>
                    {item.shortcut && (
                      <span className="shortcut">{item.shortcut}</span>
                    )}
                  </div>
                )
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
