"use client";

import { useState } from "react";
import type { RecognitionStatus } from "./types";

type CopyStatus = "idle" | "copied" | "error";

type RecognitionPanelProps = {
  text: string;
  status: RecognitionStatus;
  errorMessage: string | null;
  hasExportedImage: boolean;
  onTextChange: (text: string) => void;
};

export function RecognitionPanel({
  text,
  status,
  errorMessage,
  hasExportedImage,
  onTextChange,
}: RecognitionPanelProps) {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");

  const handleTextChange = (nextText: string) => {
    setCopyStatus("idle");
    onTextChange(nextText);
  };

  const handleCopy = async () => {
    if (!text.trim()) {
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  const stateMessage = getStateMessage(
    status,
    errorMessage,
    hasExportedImage,
    copyStatus,
  );
  const state = copyStatus === "idle" ? status : copyStatus;

  return (
    <section className="panel" aria-labelledby="recognition-title">
      <div className="panel-header">
        <div>
          <h2 id="recognition-title">Text</h2>
          <p>Review and edit the recognized result.</p>
        </div>
      </div>

      <textarea
        value={text}
        onChange={(event) => handleTextChange(event.target.value)}
        placeholder="Recognized text will appear here."
        rows={12}
      />

      <div className="recognition-state" data-state={state}>
        <p>{stateMessage}</p>
      </div>

      <div className="toolbar align-end" aria-label="Text actions">
        <button type="button" disabled={!text.trim()} onClick={handleCopy}>
          Copy
        </button>
      </div>
    </section>
  );
}

function getStateMessage(
  status: RecognitionStatus,
  errorMessage: string | null,
  hasExportedImage: boolean,
  copyStatus: CopyStatus,
) {
  if (copyStatus === "copied") {
    return "Text copied to clipboard.";
  }

  if (copyStatus === "error") {
    return "Copy failed. Select the text and copy manually.";
  }

  if (status === "loading") {
    return "Processing handwriting...";
  }

  if (status === "error") {
    return errorMessage ?? "Recognition failed.";
  }

  if (status === "empty") {
    return "No handwriting captured yet.";
  }

  if (status === "idle") {
    return "Canvas has handwriting. Recognition is available.";
  }

  if (status === "recognized" && hasExportedImage) {
    return "Recognition completed.";
  }

  return "Ready.";
}
