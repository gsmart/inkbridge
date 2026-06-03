"use client";

import { useRef, useState } from "react";
import { ReactSketchCanvas, type ReactSketchCanvasRef } from "react-sketch-canvas";
import type { CanvasPath, RecognitionStatus } from "./types";

type HandwritingCanvasProps = {
  status: RecognitionStatus;
  onClear: () => void;
  onCanvasChange: (isEmpty: boolean) => void;
  onRecognize: (imageBase64: string | null) => void;
};

export function HandwritingCanvas({
  status,
  onClear,
  onCanvasChange,
  onRecognize,
}: HandwritingCanvasProps) {
  const canvasRef = useRef<ReactSketchCanvasRef>(null);
  const [isEmpty, setIsEmpty] = useState(true);

  const handleCanvasChange = (paths: CanvasPath[]) => {
    const nextIsEmpty = paths.length === 0;
    setIsEmpty(nextIsEmpty);
    onCanvasChange(nextIsEmpty);
  };

  const handleClear = () => {
    canvasRef.current?.clearCanvas();
    setIsEmpty(true);
    onClear();
  };

  const handleUndo = async () => {
    canvasRef.current?.undo();
    const paths = await canvasRef.current?.exportPaths();
    const nextIsEmpty = !paths || paths.length === 0;
    setIsEmpty(nextIsEmpty);
    onCanvasChange(nextIsEmpty);
  };

  const handleRecognize = async () => {
    if (isEmpty) {
      onRecognize(null);
      return;
    }

    const imageBase64 = await canvasRef.current?.exportImage("png");
    onRecognize(imageBase64 ?? null);
  };

  return (
    <section className="panel" aria-labelledby="canvas-title">
      <div className="panel-header">
        <div>
          <h2 id="canvas-title">Write</h2>
          <p>Capture handwriting with pen, touch, or mouse.</p>
        </div>
        <span className="status-pill">{status}</span>
      </div>

      <div className="canvas-frame">
        <ReactSketchCanvas
          ref={canvasRef}
          className="sketch-canvas"
          width="100%"
          height="100%"
          strokeWidth={4}
          strokeColor="#0f172a"
          canvasColor="#ffffff"
          allowOnlyPointerType="all"
          onChange={handleCanvasChange}
          style={{
            border: "0",
            borderRadius: "8px",
          }}
        />
      </div>

      <div className="toolbar" aria-label="Canvas actions">
        <button type="button" onClick={handleClear} disabled={isEmpty}>
          Clear
        </button>
        <button type="button" onClick={handleUndo} disabled={isEmpty}>
          Undo
        </button>
        <button type="button" className="primary-button" onClick={handleRecognize}>
          Recognize
        </button>
      </div>
    </section>
  );
}
