"use client";

import { useState } from "react";
import { recognizeHandwriting } from "@/lib/handwriting/api";
import { HandwritingCanvas } from "./HandwritingCanvas";
import { RecognitionPanel } from "./RecognitionPanel";
import type { HandwritingInputProps, RecognitionStatus } from "./types";

type Theme = "light" | "dark";

export function HandwritingInput({
  initialText = "",
  onTextRecognized,
  onTextChange,
  className,
}: HandwritingInputProps) {
  const [text, setText] = useState(initialText);
  const [status, setStatus] = useState<RecognitionStatus>("empty");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [exportedImage, setExportedImage] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>("light");

  const handleTextChange = (nextText: string) => {
    setText(nextText);
    onTextChange?.(nextText);
  };

  const handleClear = () => {
    setStatus("empty");
    setErrorMessage(null);
    setExportedImage(null);
  };

  const handleCanvasChange = (isEmpty: boolean) => {
    setStatus(isEmpty ? "empty" : "idle");
    setErrorMessage(null);
    if (isEmpty) {
      setExportedImage(null);
    }
  };

  const handleRecognize = async (imageBase64: string | null) => {
    if (!imageBase64) {
      setStatus("error");
      setErrorMessage("Write something before recognizing handwriting.");
      return;
    }

    setExportedImage(imageBase64);
    setStatus("loading");
    setErrorMessage(null);

    try {
      const result = await recognizeHandwriting(imageBase64);
      setText(result.text);
      setStatus("recognized");
      onTextRecognized?.(result.text);
      onTextChange?.(result.text);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Recognition failed",
      );
    }
  };

  const nextTheme = theme === "light" ? "dark" : "light";

  return (
    <section
      className={["handwriting-input", className].filter(Boolean).join(" ")}
      data-theme={theme}
    >
      <header className="handwriting-header">
        <div>
          <p className="eyebrow">InkBridge</p>
          <h1>Handwriting workspace</h1>
          <p>
            Write naturally, recognize the image, then refine the captured text.
          </p>
        </div>
        <button
          type="button"
          className="theme-toggle"
          aria-pressed={theme === "dark"}
          onClick={() => setTheme(nextTheme)}
        >
          {nextTheme} mode
        </button>
      </header>

      <div className="handwriting-grid">
        <HandwritingCanvas
          status={status}
          onClear={handleClear}
          onCanvasChange={handleCanvasChange}
          onRecognize={handleRecognize}
        />
        <RecognitionPanel
          text={text}
          status={status}
          errorMessage={errorMessage}
          hasExportedImage={Boolean(exportedImage)}
          onTextChange={handleTextChange}
        />
      </div>
    </section>
  );
}
