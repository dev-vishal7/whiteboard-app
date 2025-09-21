export interface Line {
  tool: "pen" | "eraser";
  points: number[];
}

export interface Shape {
  _id: number | string;
  tool: "circle" | "rectangle";
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  selected?: boolean;
}

export type ToolType = "pen" | "eraser" | "rectangle" | "circle" | "text";

export interface ToolItem {
  type: ToolType;
  label: string;
  icon: string;
}
