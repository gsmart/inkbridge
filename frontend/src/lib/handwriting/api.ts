import type { RecognitionResult } from "@/components/handwriting";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function recognizeHandwriting(
  imageBase64: string,
): Promise<RecognitionResult> {
  const response = await fetch(`${apiUrl}/api/handwriting/recognize`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ imageBase64 }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const detail = typeof body?.detail === "string" ? body.detail : "Recognition failed";
    throw new Error(detail);
  }

  return response.json();
}
