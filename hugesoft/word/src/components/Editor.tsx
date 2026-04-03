"use client";

import { forwardRef, useEffect } from "react";

interface EditorProps {
  onContentChange: () => void;
}

const Editor = forwardRef<HTMLDivElement, EditorProps>(
  ({ onContentChange }, ref) => {
    useEffect(() => {
      const el = (ref as React.RefObject<HTMLDivElement>).current;
      if (!el) return;

      const observer = new MutationObserver(onContentChange);
      observer.observe(el, {
        childList: true,
        subtree: true,
        characterData: true,
      });

      el.addEventListener("input", onContentChange);
      return () => {
        observer.disconnect();
        el.removeEventListener("input", onContentChange);
      };
    }, [ref, onContentChange]);

    return (
      <div className="editor-canvas flex-1 overflow-auto bg-[var(--word-canvas-bg)] flex justify-center py-8">
        <div
          className="bg-white relative"
          style={{
            width: "794px",
            minHeight: "1123px",
            boxShadow: "var(--word-page-shadow)",
          }}
        >
          <div
            ref={ref}
            className="editor-content"
            contentEditable
            suppressContentEditableWarning
            spellCheck
          />
        </div>
      </div>
    );
  }
);

Editor.displayName = "Editor";
export default Editor;
