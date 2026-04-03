"use client";

import { useState, useCallback } from "react";
import { Slide, SlideElement } from "@/lib/types";
import MenuBar from "@/components/MenuBar";
import Toolbar from "@/components/Toolbar";
import SlidePanel from "@/components/SlidePanel";
import SlideCanvas from "@/components/SlideCanvas";
import Presentation from "@/components/Presentation";
import StatusBar from "@/components/StatusBar";

function generateId() {
  return Math.random().toString(36).substring(2, 11);
}

function createTitleSlide(): Slide {
  return {
    id: generateId(),
    elements: [
      {
        id: generateId(),
        type: "text",
        x: 10,
        y: 25,
        width: 80,
        height: 20,
        content: "Click to add title",
        fontSize: 44,
        fontFamily: "Segoe UI",
        bold: true,
        align: "center",
        color: "#333333",
      },
      {
        id: generateId(),
        type: "text",
        x: 20,
        y: 50,
        width: 60,
        height: 12,
        content: "Click to add subtitle",
        fontSize: 24,
        fontFamily: "Segoe UI",
        align: "center",
        color: "#666666",
      },
    ],
    background: "#ffffff",
  };
}

function createContentSlide(): Slide {
  return {
    id: generateId(),
    elements: [
      {
        id: generateId(),
        type: "text",
        x: 5,
        y: 3,
        width: 90,
        height: 12,
        content: "Click to add title",
        fontSize: 36,
        fontFamily: "Segoe UI",
        bold: true,
        align: "left",
        color: "#333333",
      },
      {
        id: generateId(),
        type: "text",
        x: 5,
        y: 20,
        width: 90,
        height: 65,
        content: "Click to add content",
        fontSize: 20,
        fontFamily: "Segoe UI",
        align: "left",
        color: "#444444",
      },
    ],
    background: "#ffffff",
  };
}

export default function Home() {
  const [slides, setSlides] = useState<Slide[]>([createTitleSlide()]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [isPresentationMode, setIsPresentationMode] = useState(false);

  const currentSlide = slides[currentSlideIndex];

  const addSlide = useCallback(() => {
    const newSlide = createContentSlide();
    setSlides((prev) => {
      const next = [...prev];
      next.splice(currentSlideIndex + 1, 0, newSlide);
      return next;
    });
    setCurrentSlideIndex((prev) => prev + 1);
    setSelectedElementId(null);
  }, [currentSlideIndex]);

  const deleteSlide = useCallback(
    (index: number) => {
      if (slides.length <= 1) return;
      setSlides((prev) => prev.filter((_, i) => i !== index));
      if (currentSlideIndex >= slides.length - 1) {
        setCurrentSlideIndex(Math.max(0, slides.length - 2));
      } else if (index <= currentSlideIndex) {
        setCurrentSlideIndex((prev) => Math.max(0, prev - 1));
      }
      setSelectedElementId(null);
    },
    [slides.length, currentSlideIndex]
  );

  const duplicateSlide = useCallback(
    (index: number) => {
      const source = slides[index];
      const duplicated: Slide = {
        ...source,
        id: generateId(),
        elements: source.elements.map((el) => ({ ...el, id: generateId() })),
      };
      setSlides((prev) => {
        const next = [...prev];
        next.splice(index + 1, 0, duplicated);
        return next;
      });
      setCurrentSlideIndex(index + 1);
    },
    [slides]
  );

  const updateSlide = useCallback(
    (updatedSlide: Slide) => {
      setSlides((prev) =>
        prev.map((s, i) => (i === currentSlideIndex ? updatedSlide : s))
      );
    },
    [currentSlideIndex]
  );

  const updateElement = useCallback(
    (elementId: string, updates: Partial<SlideElement>) => {
      setSlides((prev) =>
        prev.map((s, i) =>
          i === currentSlideIndex
            ? {
                ...s,
                elements: s.elements.map((el) =>
                  el.id === elementId ? { ...el, ...updates } : el
                ),
              }
            : s
        )
      );
    },
    [currentSlideIndex]
  );

  const addElement = useCallback(
    (element: SlideElement) => {
      setSlides((prev) =>
        prev.map((s, i) =>
          i === currentSlideIndex
            ? { ...s, elements: [...s.elements, element] }
            : s
        )
      );
      setSelectedElementId(element.id);
    },
    [currentSlideIndex]
  );

  const deleteElement = useCallback(
    (elementId: string) => {
      setSlides((prev) =>
        prev.map((s, i) =>
          i === currentSlideIndex
            ? { ...s, elements: s.elements.filter((el) => el.id !== elementId) }
            : s
        )
      );
      setSelectedElementId(null);
    },
    [currentSlideIndex]
  );

  const addTextBox = useCallback(() => {
    const el: SlideElement = {
      id: generateId(),
      type: "text",
      x: 25,
      y: 35,
      width: 50,
      height: 15,
      content: "Text box",
      fontSize: 20,
      fontFamily: "Segoe UI",
      align: "left",
      color: "#333333",
    };
    addElement(el);
  }, [addElement]);

  const addShape = useCallback(
    (shapeType: "rectangle" | "circle" | "triangle") => {
      const el: SlideElement = {
        id: generateId(),
        type: "shape",
        x: 35,
        y: 30,
        width: 20,
        height: 30,
        content: "",
        backgroundColor: shapeType === "rectangle" ? "#4285f4" : shapeType === "circle" ? "#ea4335" : "#fbbc04",
        shapeType,
      };
      addElement(el);
    },
    [addElement]
  );

  const addImage = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target?.result as string;
        const el: SlideElement = {
          id: generateId(),
          type: "image",
          x: 25,
          y: 20,
          width: 40,
          height: 50,
          content: dataUrl,
        };
        addElement(el);
      };
      reader.readAsDataURL(file);
    };
    input.click();
  }, [addElement]);

  const selectedElement = currentSlide?.elements.find(
    (el) => el.id === selectedElementId
  );

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      <MenuBar
        onNewPresentation={() => {
          setSlides([createTitleSlide()]);
          setCurrentSlideIndex(0);
          setSelectedElementId(null);
        }}
        onPresent={() => setIsPresentationMode(true)}
        onAddSlide={addSlide}
        onDeleteSlide={() => deleteSlide(currentSlideIndex)}
        onDuplicateSlide={() => duplicateSlide(currentSlideIndex)}
        onAddTextBox={addTextBox}
        onAddShape={addShape}
        onAddImage={addImage}
      />
      <Toolbar
        selectedElement={selectedElement ?? null}
        onUpdateElement={(updates) => {
          if (selectedElementId) updateElement(selectedElementId, updates);
        }}
        onAddTextBox={addTextBox}
        onAddShape={addShape}
        onAddImage={addImage}
        onAddSlide={addSlide}
      />
      <div className="flex flex-1 overflow-hidden">
        <SlidePanel
          slides={slides}
          currentSlideIndex={currentSlideIndex}
          onSelectSlide={(i) => {
            setCurrentSlideIndex(i);
            setSelectedElementId(null);
          }}
          onDeleteSlide={deleteSlide}
          onDuplicateSlide={duplicateSlide}
          onAddSlide={addSlide}
        />
        <SlideCanvas
          slide={currentSlide}
          selectedElementId={selectedElementId}
          onSelectElement={setSelectedElementId}
          onUpdateElement={updateElement}
          onDeleteElement={deleteElement}
          onDeselectAll={() => setSelectedElementId(null)}
        />
      </div>
      <StatusBar
        currentSlide={currentSlideIndex + 1}
        totalSlides={slides.length}
        onPresent={() => setIsPresentationMode(true)}
      />
      {isPresentationMode && (
        <Presentation
          slides={slides}
          initialSlide={currentSlideIndex}
          onExit={() => setIsPresentationMode(false)}
        />
      )}
    </div>
  );
}
