"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  CellData,
  CellMap,
  evaluateFormula,
  getCellKey,
  getColumnLabel,
  TOTAL_COLS,
  TOTAL_ROWS,
  DEFAULT_COL_WIDTH,
  DEFAULT_ROW_HEIGHT,
} from "@/lib/formulas";

interface SheetProps {
  cells: CellMap;
  onCellsChange: (cells: CellMap) => void;
  selectedCol: number;
  selectedRow: number;
  onSelect: (col: number, row: number) => void;
}

export default function Sheet({
  cells,
  onCellsChange,
  selectedCol,
  selectedRow,
  onSelect,
}: SheetProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState("");
  const editInputRef = useRef<HTMLInputElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const ROW_HEADER_WIDTH = 46;

  const getCell = useCallback(
    (col: number, row: number): CellData | undefined => {
      const key = getCellKey(getColumnLabel(col), row);
      return cells[key];
    },
    [cells]
  );

  const commitEdit = useCallback(
    (col: number, row: number, value: string) => {
      const key = getCellKey(getColumnLabel(col), row);
      const trimmed = value.trim();

      if (trimmed === "") {
        const newCells = { ...cells };
        delete newCells[key];
        onCellsChange(newCells);
      } else {
        const existingCell = cells[key];
        const isFormula = trimmed.startsWith("=");
        const display = isFormula ? evaluateFormula(trimmed, cells) : trimmed;

        onCellsChange({
          ...cells,
          [key]: {
            ...existingCell,
            value: trimmed,
            display,
            formula: isFormula ? trimmed : undefined,
          },
        });
      }

      setEditing(false);
    },
    [cells, onCellsChange]
  );

  const startEditing = useCallback(
    (col: number, row: number) => {
      const cell = getCell(col, row);
      setEditValue(cell?.value || "");
      setEditing(true);
    },
    [getCell]
  );

  useEffect(() => {
    if (editing && editInputRef.current) {
      editInputRef.current.focus();
    }
  }, [editing]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (editing) {
        if (e.key === "Enter") {
          e.preventDefault();
          commitEdit(selectedCol, selectedRow, editValue);
          if (selectedRow < TOTAL_ROWS) {
            onSelect(selectedCol, selectedRow + 1);
          }
        } else if (e.key === "Tab") {
          e.preventDefault();
          commitEdit(selectedCol, selectedRow, editValue);
          if (selectedCol < TOTAL_COLS - 1) {
            onSelect(selectedCol + 1, selectedRow);
          }
        } else if (e.key === "Escape") {
          setEditing(false);
        }
        return;
      }

      // Non-editing mode
      switch (e.key) {
        case "ArrowUp":
          e.preventDefault();
          if (selectedRow > 1) onSelect(selectedCol, selectedRow - 1);
          break;
        case "ArrowDown":
          e.preventDefault();
          if (selectedRow < TOTAL_ROWS) onSelect(selectedCol, selectedRow + 1);
          break;
        case "ArrowLeft":
          e.preventDefault();
          if (selectedCol > 0) onSelect(selectedCol - 1, selectedRow);
          break;
        case "ArrowRight":
          e.preventDefault();
          if (selectedCol < TOTAL_COLS - 1) onSelect(selectedCol + 1, selectedRow);
          break;
        case "Tab":
          e.preventDefault();
          if (selectedCol < TOTAL_COLS - 1) onSelect(selectedCol + 1, selectedRow);
          break;
        case "Enter":
          e.preventDefault();
          startEditing(selectedCol, selectedRow);
          break;
        case "Delete":
        case "Backspace":
          e.preventDefault();
          commitEdit(selectedCol, selectedRow, "");
          break;
        case "F2":
          e.preventDefault();
          startEditing(selectedCol, selectedRow);
          break;
        default:
          if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
            setEditValue(e.key);
            setEditing(true);
          }
          break;
      }
    },
    [editing, editValue, selectedCol, selectedRow, commitEdit, onSelect, startEditing]
  );

  const handleCellClick = useCallback(
    (col: number, row: number) => {
      if (editing) {
        commitEdit(selectedCol, selectedRow, editValue);
      }
      onSelect(col, row);
    },
    [editing, selectedCol, selectedRow, editValue, commitEdit, onSelect]
  );

  const handleCellDoubleClick = useCallback(
    (col: number, row: number) => {
      onSelect(col, row);
      startEditing(col, row);
    },
    [onSelect, startEditing]
  );

  // Scroll selected cell into view
  useEffect(() => {
    if (gridRef.current) {
      const cellLeft = ROW_HEADER_WIDTH + selectedCol * DEFAULT_COL_WIDTH;
      const cellTop = DEFAULT_ROW_HEIGHT + (selectedRow - 1) * DEFAULT_ROW_HEIGHT;
      const container = gridRef.current;

      const viewLeft = container.scrollLeft;
      const viewTop = container.scrollTop;
      const viewRight = viewLeft + container.clientWidth;
      const viewBottom = viewTop + container.clientHeight;

      if (cellLeft < viewLeft + ROW_HEADER_WIDTH) {
        container.scrollLeft = cellLeft - ROW_HEADER_WIDTH;
      } else if (cellLeft + DEFAULT_COL_WIDTH > viewRight) {
        container.scrollLeft = cellLeft + DEFAULT_COL_WIDTH - container.clientWidth;
      }

      if (cellTop < viewTop + DEFAULT_ROW_HEIGHT) {
        container.scrollTop = cellTop - DEFAULT_ROW_HEIGHT;
      } else if (cellTop + DEFAULT_ROW_HEIGHT > viewBottom) {
        container.scrollTop = cellTop + DEFAULT_ROW_HEIGHT - container.clientHeight;
      }
    }
  }, [selectedCol, selectedRow]);

  const totalWidth = ROW_HEADER_WIDTH + TOTAL_COLS * DEFAULT_COL_WIDTH;
  const totalHeight = DEFAULT_ROW_HEIGHT + TOTAL_ROWS * DEFAULT_ROW_HEIGHT;

  return (
    <div
      ref={gridRef}
      className="flex-1 overflow-auto relative outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        style={{
          width: totalWidth,
          height: totalHeight,
          position: "relative",
        }}
      >
        {/* Corner cell */}
        <div
          className="sticky top-0 left-0 z-30 bg-[#f8f9fa] border-b border-r border-gray-300"
          style={{
            width: ROW_HEADER_WIDTH,
            height: DEFAULT_ROW_HEIGHT,
          }}
        />

        {/* Column headers */}
        <div className="sticky top-0 z-20" style={{ marginLeft: ROW_HEADER_WIDTH }}>
          <div className="flex" style={{ height: DEFAULT_ROW_HEIGHT }}>
            {Array.from({ length: TOTAL_COLS }, (_, ci) => (
              <div
                key={ci}
                className={`flex items-center justify-center text-[12px] font-medium border-b border-r border-gray-300 shrink-0 ${
                  ci === selectedCol
                    ? "bg-[#d3e3fd] text-[#1a73e8]"
                    : "bg-[#f8f9fa] text-gray-600"
                }`}
                style={{ width: DEFAULT_COL_WIDTH, height: DEFAULT_ROW_HEIGHT }}
              >
                {getColumnLabel(ci)}
              </div>
            ))}
          </div>
        </div>

        {/* Row headers */}
        <div
          className="sticky left-0 z-20"
          style={{
            position: "absolute",
            top: DEFAULT_ROW_HEIGHT,
            left: 0,
            width: ROW_HEADER_WIDTH,
          }}
        >
          {Array.from({ length: TOTAL_ROWS }, (_, ri) => {
            const row = ri + 1;
            return (
              <div
                key={row}
                className={`flex items-center justify-center text-[12px] font-medium border-b border-r border-gray-300 ${
                  row === selectedRow
                    ? "bg-[#d3e3fd] text-[#1a73e8]"
                    : "bg-[#f8f9fa] text-gray-600"
                }`}
                style={{ height: DEFAULT_ROW_HEIGHT, width: ROW_HEADER_WIDTH }}
              >
                {row}
              </div>
            );
          })}
        </div>

        {/* Cells */}
        <div
          style={{
            position: "absolute",
            top: DEFAULT_ROW_HEIGHT,
            left: ROW_HEADER_WIDTH,
          }}
        >
          {Array.from({ length: TOTAL_ROWS }, (_, ri) => {
            const row = ri + 1;
            return (
              <div key={row} className="flex">
                {Array.from({ length: TOTAL_COLS }, (_, ci) => {
                  const cell = getCell(ci, row);
                  const isSelected = ci === selectedCol && row === selectedRow;
                  const isEditing = isSelected && editing;

                  return (
                    <div
                      key={ci}
                      className={`relative border-b border-r border-gray-200 shrink-0 ${
                        isSelected ? "z-10" : ""
                      }`}
                      style={{
                        width: DEFAULT_COL_WIDTH,
                        height: DEFAULT_ROW_HEIGHT,
                        backgroundColor: cell?.fillColor || "white",
                      }}
                      onClick={() => handleCellClick(ci, row)}
                      onDoubleClick={() => handleCellDoubleClick(ci, row)}
                    >
                      {isEditing ? (
                        <input
                          ref={editInputRef}
                          className="absolute inset-0 w-full h-full px-1 text-[13px] outline-none border-2 border-[#1a73e8] bg-white z-20"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onBlur={() => commitEdit(selectedCol, selectedRow, editValue)}
                        />
                      ) : (
                        <>
                          {isSelected && (
                            <div className="absolute inset-0 border-2 border-[#1a73e8] pointer-events-none z-10" />
                          )}
                          <div
                            className="px-1 leading-[25px] truncate text-[13px]"
                            style={{
                              fontWeight: cell?.bold ? "bold" : "normal",
                              fontStyle: cell?.italic ? "italic" : "normal",
                              textDecoration: [
                                cell?.underline ? "underline" : "",
                                cell?.strikethrough ? "line-through" : "",
                              ]
                                .filter(Boolean)
                                .join(" ") || "none",
                              textAlign: cell?.align || "left",
                              color: cell?.textColor || "#000",
                              fontFamily: cell?.fontFamily || "inherit",
                              fontSize: cell?.fontSize ? `${cell.fontSize}px` : "13px",
                            }}
                          >
                            {cell?.display || ""}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
