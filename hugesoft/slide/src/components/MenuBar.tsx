"use client";

import { useState, useRef, useEffect } from "react";

interface MenuBarProps {
  onNewPresentation: () => void;
  onPresent: () => void;
  onAddSlide: () => void;
  onDeleteSlide: () => void;
  onDuplicateSlide: () => void;
  onAddTextBox: () => void;
  onAddShape: (type: "rectangle" | "circle" | "triangle") => void;
  onAddImage: () => void;
}

interface MenuItem {
  label: string;
  action?: () => void;
  divider?: boolean;
  disabled?: boolean;
}

export default function MenuBar({
  onNewPresentation,
  onPresent,
  onAddSlide,
  onDeleteSlide,
  onDuplicateSlide,
  onAddTextBox,
  onAddShape,
  onAddImage,
}: MenuBarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menus: Record<string, MenuItem[]> = {
    File: [
      { label: "New Presentation", action: onNewPresentation },
      { label: "", divider: true },
      { label: "Print", disabled: true },
    ],
    Edit: [
      { label: "Undo", disabled: true },
      { label: "Redo", disabled: true },
      { label: "", divider: true },
      { label: "Cut", disabled: true },
      { label: "Copy", disabled: true },
      { label: "Paste", disabled: true },
      { label: "Delete", disabled: true },
      { label: "", divider: true },
      { label: "Select All", disabled: true },
    ],
    View: [
      { label: "Present", action: onPresent },
      { label: "", divider: true },
      { label: "Zoom In", disabled: true },
      { label: "Zoom Out", disabled: true },
    ],
    Insert: [
      { label: "Text Box", action: onAddTextBox },
      { label: "", divider: true },
      { label: "Rectangle", action: () => onAddShape("rectangle") },
      { label: "Circle", action: () => onAddShape("circle") },
      { label: "Triangle", action: () => onAddShape("triangle") },
      { label: "", divider: true },
      { label: "Image...", action: onAddImage },
    ],
    Format: [
      { label: "Bold", disabled: true },
      { label: "Italic", disabled: true },
      { label: "Underline", disabled: true },
    ],
    Slide: [
      { label: "New Slide", action: onAddSlide },
      { label: "Duplicate Slide", action: onDuplicateSlide },
      { label: "Delete Slide", action: onDeleteSlide },
    ],
    Tools: [{ label: "Spelling", disabled: true }],
    Help: [{ label: "About Hugesoft Slide", disabled: true }],
  };

  return (
    <div
      ref={menuRef}
      className="flex items-center h-8 px-2 text-white select-none shrink-0"
      style={{ background: "var(--menubar-bg)" }}
    >
      <span className="font-semibold text-sm mr-4 tracking-wide">
        Hugesoft Slide
      </span>
      {Object.keys(menus).map((menuName) => (
        <div key={menuName} className="relative">
          <button
            className="menu-item"
            onMouseDown={() =>
              setOpenMenu(openMenu === menuName ? null : menuName)
            }
            onMouseEnter={() => {
              if (openMenu) setOpenMenu(menuName);
            }}
          >
            {menuName}
          </button>
          {openMenu === menuName && (
            <div className="absolute left-0 top-full bg-white border border-gray-200 rounded shadow-lg py-1 z-50 min-w-[180px]">
              {menus[menuName].map((item, idx) =>
                item.divider ? (
                  <div key={idx} className="context-menu-divider" />
                ) : (
                  <button
                    key={idx}
                    className={`dropdown-item w-full text-left ${
                      item.disabled
                        ? "opacity-40 cursor-default"
                        : ""
                    }`}
                    onClick={() => {
                      if (!item.disabled && item.action) {
                        item.action();
                        setOpenMenu(null);
                      }
                    }}
                    disabled={item.disabled}
                  >
                    {item.label}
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
