export type HandwritingInputProps = {
  initialText?: string;
  onTextRecognized?: (text: string) => void;
  onTextChange?: (text: string) => void;
  className?: string;
};

export type RecognitionResult = {
  text: string;
  confidence?: number | null;
  provider?: string;
};

export type CanvasPath = {
  paths: Array<{
    x: number;
    y: number;
  }>;
  strokeWidth: number;
  strokeColor: string;
  drawMode: boolean;
};

export type RecognitionStatus = "empty" | "idle" | "loading" | "error" | "recognized";
