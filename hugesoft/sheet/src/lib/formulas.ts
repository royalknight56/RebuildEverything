export interface CellData {
  value: string;
  display: string;
  formula?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  align?: "left" | "center" | "right";
  fontFamily?: string;
  fontSize?: number;
  textColor?: string;
  fillColor?: string;
}

export type CellMap = Record<string, CellData>;

function colToIndex(col: string): number {
  return col.charCodeAt(0) - 65;
}

function indexToCol(index: number): string {
  return String.fromCharCode(65 + index);
}

function parseCellRef(ref: string): { col: string; row: number } | null {
  const match = ref.match(/^([A-Z])(\d+)$/);
  if (!match) return null;
  return { col: match[1], row: parseInt(match[2], 10) };
}

function getCellValue(cellKey: string, cells: CellMap, visited: Set<string>): number {
  if (visited.has(cellKey)) return NaN; // circular reference
  visited.add(cellKey);

  const cell = cells[cellKey];
  if (!cell) return 0;

  if (cell.value.startsWith("=")) {
    const result = evaluateFormula(cell.value, cells, new Set(visited));
    return typeof result === "number" ? result : parseFloat(result) || 0;
  }

  const num = parseFloat(cell.value);
  return isNaN(num) ? 0 : num;
}

function expandRange(range: string): string[] {
  const parts = range.split(":");
  if (parts.length !== 2) return [];

  const start = parseCellRef(parts[0].trim());
  const end = parseCellRef(parts[1].trim());
  if (!start || !end) return [];

  const cells: string[] = [];
  const startCol = colToIndex(start.col);
  const endCol = colToIndex(end.col);
  const startRow = start.row;
  const endRow = end.row;

  for (let c = Math.min(startCol, endCol); c <= Math.max(startCol, endCol); c++) {
    for (let r = Math.min(startRow, endRow); r <= Math.max(startRow, endRow); r++) {
      cells.push(`${indexToCol(c)}-${r}`);
    }
  }
  return cells;
}

function getValuesFromRange(range: string, cells: CellMap, visited: Set<string>): number[] {
  const cellKeys = expandRange(range);
  return cellKeys.map((key) => getCellValue(key, cells, new Set(visited)));
}

function evaluateArithmetic(expr: string, cells: CellMap, visited: Set<string>): number {
  let expression = expr.replace(/([A-Z])(\d+)/g, (_match, col: string, row: string) => {
    const key = `${col}-${row}`;
    const val = getCellValue(key, cells, new Set(visited));
    return val.toString();
  });

  try {
    // Only allow safe characters: digits, operators, parentheses, dots, spaces, minus
    if (/^[\d+\-*/().e\s]+$/.test(expression)) {
      const fn = new Function(`return (${expression})`);
      const result = fn();
      return typeof result === "number" ? result : NaN;
    }
    return NaN;
  } catch {
    return NaN;
  }
}

export function evaluateFormula(
  formula: string,
  cells: CellMap,
  visited: Set<string> = new Set()
): string {
  if (!formula.startsWith("=")) return formula;

  const expr = formula.substring(1).trim().toUpperCase();

  const funcMatch = expr.match(/^(SUM|AVERAGE|COUNT|MAX|MIN|AVG)\((.+)\)$/);
  if (funcMatch) {
    const funcName = funcMatch[1];
    const arg = funcMatch[2].trim();

    let values: number[];
    if (arg.includes(":")) {
      values = getValuesFromRange(arg, cells, visited);
    } else {
      values = arg.split(",").map((ref) => {
        const trimmed = ref.trim();
        const parsed = parseCellRef(trimmed);
        if (parsed) {
          return getCellValue(`${parsed.col}-${parsed.row}`, cells, new Set(visited));
        }
        return parseFloat(trimmed) || 0;
      });
    }

    const validValues = values.filter((v) => !isNaN(v));

    switch (funcName) {
      case "SUM":
        return validValues.reduce((a, b) => a + b, 0).toString();
      case "AVERAGE":
      case "AVG":
        return validValues.length > 0
          ? (validValues.reduce((a, b) => a + b, 0) / validValues.length).toString()
          : "0";
      case "COUNT":
        return validValues.length.toString();
      case "MAX":
        return validValues.length > 0 ? Math.max(...validValues).toString() : "0";
      case "MIN":
        return validValues.length > 0 ? Math.min(...validValues).toString() : "0";
      default:
        return "#ERROR";
    }
  }

  const result = evaluateArithmetic(expr, cells, visited);
  if (isNaN(result)) return "#ERROR";

  if (Number.isInteger(result)) return result.toString();
  return parseFloat(result.toFixed(10)).toString();
}

export function recalculate(cells: CellMap): CellMap {
  const updated = { ...cells };
  for (const key of Object.keys(updated)) {
    const cell = updated[key];
    if (cell.value.startsWith("=")) {
      const display = evaluateFormula(cell.value, updated);
      updated[key] = { ...cell, display, formula: cell.value };
    } else {
      updated[key] = { ...cell, display: cell.value, formula: undefined };
    }
  }
  return updated;
}

export function getCellKey(col: string, row: number): string {
  return `${col}-${row}`;
}

export function getColumnLabel(index: number): string {
  return indexToCol(index);
}

export const TOTAL_COLS = 26;
export const TOTAL_ROWS = 100;
export const DEFAULT_COL_WIDTH = 100;
export const DEFAULT_ROW_HEIGHT = 25;
