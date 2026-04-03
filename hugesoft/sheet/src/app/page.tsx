"use client";

import { useState, useCallback } from "react";
import MenuBar from "@/components/MenuBar";
import Toolbar from "@/components/Toolbar";
import FormulaBar from "@/components/FormulaBar";
import Sheet from "@/components/Sheet";
import SheetTabs from "@/components/SheetTabs";
import {
  CellData,
  CellMap,
  getCellKey,
  getColumnLabel,
  recalculate,
} from "@/lib/formulas";

interface SheetData {
  name: string;
  cells: CellMap;
}

export default function Home() {
  const [sheets, setSheets] = useState<SheetData[]>([
    { name: "Sheet1", cells: {} },
    { name: "Sheet2", cells: {} },
  ]);
  const [activeSheetIndex, setActiveSheetIndex] = useState(0);
  const [selectedCol, setSelectedCol] = useState(0);
  const [selectedRow, setSelectedRow] = useState(1);
  const [formulaBarValue, setFormulaBarValue] = useState("");

  const activeSheet = sheets[activeSheetIndex];
  const selectedCellKey = getCellKey(getColumnLabel(selectedCol), selectedRow);
  const selectedCellData = activeSheet.cells[selectedCellKey] || null;
  const cellRef = `${getColumnLabel(selectedCol)}${selectedRow}`;

  const handleCellsChange = useCallback(
    (newCells: CellMap) => {
      const recalced = recalculate(newCells);
      setSheets((prev) => {
        const updated = [...prev];
        updated[activeSheetIndex] = { ...updated[activeSheetIndex], cells: recalced };
        return updated;
      });
      const key = getCellKey(getColumnLabel(selectedCol), selectedRow);
      setFormulaBarValue(recalced[key]?.value || "");
    },
    [activeSheetIndex, selectedCol, selectedRow]
  );

  const handleSelect = useCallback(
    (col: number, row: number) => {
      setSelectedCol(col);
      setSelectedRow(row);
      const key = getCellKey(getColumnLabel(col), row);
      const cell = activeSheet.cells[key];
      setFormulaBarValue(cell?.value || "");
    },
    [activeSheet.cells]
  );

  const handleFormatChange = useCallback(
    (formatKey: keyof CellData, formatValue: unknown) => {
      const cellKey = getCellKey(getColumnLabel(selectedCol), selectedRow);
      const existing = activeSheet.cells[cellKey];
      const base: CellData = {
        value: existing?.value || "",
        display: existing?.display || "",
      };
      const updated: CellData = {
        ...base,
        ...existing,
        [formatKey]: formatValue,
      };
      handleCellsChange({ ...activeSheet.cells, [cellKey]: updated });
    },
    [selectedCol, selectedRow, activeSheet.cells, handleCellsChange]
  );

  const handleFormulaBarChange = useCallback((value: string) => {
    setFormulaBarValue(value);
  }, []);

  const handleFormulaBarKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const cellKey = getCellKey(getColumnLabel(selectedCol), selectedRow);
        const existing = activeSheet.cells[cellKey];
        const isFormula = formulaBarValue.startsWith("=");
        const newCells = {
          ...activeSheet.cells,
          [cellKey]: {
            ...existing,
            value: formulaBarValue,
            display: formulaBarValue,
            formula: isFormula ? formulaBarValue : undefined,
          },
        };
        handleCellsChange(newCells);
        if (selectedRow < 100) {
          handleSelect(selectedCol, selectedRow + 1);
        }
      } else if (e.key === "Escape") {
        const cell = activeSheet.cells[selectedCellKey];
        setFormulaBarValue(cell?.value || "");
      }
    },
    [
      selectedCol,
      selectedRow,
      formulaBarValue,
      activeSheet.cells,
      handleCellsChange,
      handleSelect,
      selectedCellKey,
    ]
  );

  const handleAddSheet = useCallback(() => {
    setSheets((prev) => [
      ...prev,
      { name: `Sheet${prev.length + 1}`, cells: {} },
    ]);
  }, []);

  const handleSheetSelect = useCallback(
    (index: number) => {
      setActiveSheetIndex(index);
      setSelectedCol(0);
      setSelectedRow(1);
      const key = getCellKey("A", 1);
      setFormulaBarValue(sheets[index].cells[key]?.value || "");
    },
    [sheets]
  );

  return (
    <div className="flex flex-col h-screen">
      <MenuBar />
      <Toolbar selectedCell={selectedCellData} onFormatChange={handleFormatChange} />
      <FormulaBar
        cellRef={cellRef}
        value={formulaBarValue}
        onChange={handleFormulaBarChange}
        onKeyDown={handleFormulaBarKeyDown}
      />
      <Sheet
        cells={activeSheet.cells}
        onCellsChange={handleCellsChange}
        selectedCol={selectedCol}
        selectedRow={selectedRow}
        onSelect={handleSelect}
      />
      <SheetTabs
        sheets={sheets.map((s) => s.name)}
        activeSheet={activeSheetIndex}
        onSelect={handleSheetSelect}
        onAdd={handleAddSheet}
      />
    </div>
  );
}
