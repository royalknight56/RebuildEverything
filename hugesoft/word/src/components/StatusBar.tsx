"use client";

interface StatusBarProps {
  wordCount: number;
  charCount: number;
}

export default function StatusBar({ wordCount, charCount }: StatusBarProps) {
  return (
    <div className="flex items-center justify-between h-6 bg-[var(--word-blue)] text-white text-xs px-3 select-none">
      <div className="flex items-center gap-4">
        <span>Page 1 of 1</span>
        <span className="w-px h-3 bg-white/30" />
        <span>
          {wordCount} {wordCount === 1 ? "word" : "words"}
        </span>
        <span className="w-px h-3 bg-white/30" />
        <span>
          {charCount} {charCount === 1 ? "character" : "characters"}
        </span>
      </div>
      <div className="flex items-center gap-4">
        <span>English (US)</span>
        <span className="w-px h-3 bg-white/30" />
        <span>100%</span>
      </div>
    </div>
  );
}
