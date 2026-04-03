"use client";

import { Play } from "lucide-react";

interface StatusBarProps {
  currentSlide: number;
  totalSlides: number;
  onPresent: () => void;
}

export default function StatusBar({
  currentSlide,
  totalSlides,
  onPresent,
}: StatusBarProps) {
  return (
    <div className="h-7 flex items-center justify-between px-4 border-t border-gray-300 bg-white text-xs text-gray-600 shrink-0 select-none">
      <div className="flex items-center gap-4">
        <span>
          Slide {currentSlide} of {totalSlides}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          className="flex items-center gap-1 px-2 py-0.5 rounded hover:bg-gray-100 transition-colors"
          onClick={onPresent}
          title="Start Presentation"
        >
          <Play size={12} />
          Present
        </button>
      </div>
    </div>
  );
}
