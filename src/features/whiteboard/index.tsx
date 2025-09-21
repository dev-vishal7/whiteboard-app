import { useState, useRef } from "react";
import { Stage, Layer, Line, Circle, Rect } from "react-konva";
import type { Line as LineInterface, Shape, ToolType } from "./types";
import ToolBar from "./components/ToolBar";

const WhiteBoard = () => {
  const [selectedTool, setSelectedTool] = useState<ToolType>("pen");

  const [lines, setLines] = useState<LineInterface[]>([]);
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [currentShape, setCurrentShape] = useState<Shape | null>(null);

  const isDrawing = useRef(false);

  const handleMouseDown = (e: any) => {
    const pos = e.target.getStage().getPointerPosition();
    isDrawing.current = true;

    if (selectedTool === "pen" || selectedTool === "eraser") {
      setLines([...lines, { tool: selectedTool, points: [pos.x, pos.y] }]);
    } else if (selectedTool === "circle" || selectedTool === "rectangle") {
      setCurrentShape({
        _id: new Date().getTime(),
        tool: selectedTool,
        startX: pos.x,
        startY: pos.y,
        endX: pos.x,
        endY: pos.y,
      });
    }
  };

  const handleMouseMove = (e: any) => {
    if (!isDrawing.current) return;

    const stage = e.target.getStage();
    const point = stage.getPointerPosition();
    const shape = stage.getIntersection(point);
    const shapeType = shape?.getClassName() || null;
    if (
      (selectedTool === "pen" || selectedTool === "eraser") &&
      (shapeType === "Line" || !shapeType)
    ) {
      let lastLine = lines[lines.length - 1];
      lastLine.points = lastLine.points.concat([point.x, point.y]);
      lines.splice(lines.length - 1, 1, lastLine);
      setLines([...lines]);
    } else if (selectedTool === "circle" || selectedTool === "rectangle") {
      if (currentShape) {
        setCurrentShape({
          ...currentShape,
          endX: point.x,
          endY: point.y,
        });
      }
    } else if (selectedTool === "eraser" && shapeType && shapeType !== "Line") {
      const shapeId = shape.getAttr("_id");
      setShapes(
        shapes.map((el) =>
          el._id === shapeId ? { ...el, selected: true } : el
        )
      );
    }
  };

  const handleMouseUp = () => {
    isDrawing.current = false;

    if (currentShape) {
      setShapes([...shapes, currentShape]);
      setCurrentShape(null);
    } else {
      const updatedShapes = shapes.filter((shape) => shape.selected !== true);
      setShapes(updatedShapes);
    }
  };

  return (
    <div>
      <ToolBar selectedTool={selectedTool} onSelectTool={setSelectedTool} />
      <Stage
        width={window.innerWidth}
        height={window.innerHeight}
        onMouseDown={handleMouseDown}
        onMousemove={handleMouseMove}
        onMouseup={handleMouseUp}
      >
        <Layer>
          {lines.map((line, i) => (
            <Line
              key={i}
              points={line.points}
              stroke="#df4b26"
              strokeWidth={5}
              tension={0.5}
              lineCap="round"
              lineJoin="round"
              globalCompositeOperation={
                line.tool === "eraser" ? "destination-out" : "source-over"
              }
            />
          ))}

          {shapes.map((shape, i) => {
            const width = shape.endX - shape.startX;
            const height = shape.endY - shape.startY;
            return shape.tool === "circle" ? (
              <Circle
                key={i}
                _id={shape._id}
                x={shape.startX + width / 2}
                y={shape.startY + height / 2}
                radius={Math.sqrt(width * width + height * height) / 2}
                stroke={shape.selected ? "red" : "black"}
                strokeWidth={2}
                draggable
              />
            ) : (
              <Rect
                key={i}
                _id={shape._id}
                x={shape.startX}
                y={shape.startY}
                width={width}
                height={height}
                stroke={shape.selected ? "red" : "black"}
                strokeWidth={2}
                draggable
              />
            );
          })}

          {currentShape &&
            (currentShape.tool === "circle" ? (
              <Circle
                x={
                  currentShape.startX +
                  (currentShape.endX - currentShape.startX) / 2
                }
                y={
                  currentShape.startY +
                  (currentShape.endY - currentShape.startY) / 2
                }
                radius={
                  Math.sqrt(
                    Math.pow(currentShape.endX - currentShape.startX, 2) +
                      Math.pow(currentShape.endY - currentShape.startY, 2)
                  ) / 2
                }
                stroke="gray"
                strokeWidth={2}
                dash={[10, 5]}
              />
            ) : (
              <Rect
                x={currentShape.startX}
                y={currentShape.startY}
                width={currentShape.endX - currentShape.startX}
                height={currentShape.endY - currentShape.startY}
                stroke="gray"
                strokeWidth={2}
                dash={[10, 5]}
              />
            ))}
        </Layer>
      </Stage>
    </div>
  );
};

export default WhiteBoard;
