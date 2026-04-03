"use client";

import { useState, useRef, useCallback } from "react";
import MenuBar from "@/components/MenuBar";
import Toolbar from "@/components/Toolbar";
import Editor from "@/components/Editor";
import StatusBar from "@/components/StatusBar";

export default function Home() {
  const [title, setTitle] = useState("Untitled Document");
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const editorRef = useRef<HTMLDivElement>(null);

  const handleContentChange = useCallback(() => {
    if (editorRef.current) {
      const text = editorRef.current.innerText || "";
      const trimmed = text.trim();
      setCharCount(trimmed.length);
      const words = trimmed ? trimmed.split(/\s+/).length : 0;
      setWordCount(words);
    }
  }, []);

  return (
    <div className="h-screen flex flex-col bg-[var(--word-toolbar-bg)]">
      {/* Title bar */}
      <div className="flex items-center h-9 bg-[var(--word-blue)] px-3 gap-3">
        <div className="flex items-center gap-2">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="flex-shrink-0"
          >
            <rect width="16" height="16" rx="2" fill="white" />
            <text
              x="3"
              y="12.5"
              fontFamily="Segoe UI, sans-serif"
              fontSize="11"
              fontWeight="bold"
              fill="#2b579a"
            >
              W
            </text>
          </svg>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-transparent text-white text-sm border-none outline-none w-60 placeholder-white/60"
            placeholder="Document title"
          />
        </div>
      </div>

      <MenuBar />
      <Toolbar editorRef={editorRef} />

      {/* Ruler */}
      <div className="ruler">
        <div className="w-full h-full relative ml-[calc(50%-397px)]">
          {Array.from({ length: 33 }).map((_, i) => {
            const isMajor = i % 4 === 0;
            return (
              <div
                key={i}
                className="ruler-mark"
                style={{
                  left: `${i * 24}px`,
                  height: isMajor ? "10px" : "5px",
                }}
              >
                {isMajor && i > 0 && (
                  <span className="absolute -top-3.5 -left-1 text-[9px] text-gray-500">
                    {i / 4}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <Editor ref={editorRef} onContentChange={handleContentChange} />
      <StatusBar wordCount={wordCount} charCount={charCount} />
    </div>
  );
}
