import React from "react";
import type { ToolItem, ToolType } from "../types";

interface ToolBarProps {
  selectedTool: ToolType;
  onSelectTool: (tool: ToolType) => void;
}

const tools: ToolItem[] = [
  { type: "pen", label: "Pen", icon: "🖊️" },
  { type: "eraser", label: "Eraser", icon: "🧽" },
  { type: "rectangle", label: "Box", icon: "◻️" },
  { type: "circle", label: "Circle", icon: "🔵" },
  { type: "text", label: "Text", icon: "🔤" },
];

const ToolBar: React.FC<ToolBarProps> = ({ selectedTool, onSelectTool }) => {
  return (
    <div className="flex gap-2 p-2 bg-gray-100 rounded shadow w-fit">
      {tools.map((tool) => (
        <button
          key={tool.type}
          onClick={() => onSelectTool(tool.type)}
          className={`
            flex items-center gap-1 px-3 py-2 rounded
            text-sm font-medium transition
            ${
              selectedTool === tool.type
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-800 hover:bg-gray-200"
            }
          `}
        >
          <span>{tool.icon}</span>
          <span>{tool.label}</span>
        </button>
      ))}
    </div>
  );
};

export default ToolBar;
