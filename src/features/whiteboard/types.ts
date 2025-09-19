export interface Line {
  tool: string;
  points: number[];
}

export type ToolType = "pen" | "eraser" | "rectangle" | "circle" | "text";

export interface ToolItem {
  type: ToolType;
  label: string;
  icon: string;
}
