import os

from openai import OpenAI

from app.schemas.handwriting import (
    HandwritingRecognitionRequest,
    HandwritingRecognitionResponse,
)
from app.services.providers.base import RecognitionProvider


class OpenAIRecognitionProvider(RecognitionProvider):
    provider_name = "openai"

    def __init__(self) -> None:
        api_key = os.getenv("OPENAI_API_KEY")
        if not api_key:
            raise ValueError("OPENAI_API_KEY is required for the OpenAI provider")

        self.client = OpenAI(api_key=api_key)
        self.model = os.getenv("OPENAI_VISION_MODEL", "gpt-4.1-mini")

    def recognize(
        self,
        request: HandwritingRecognitionRequest,
    ) -> HandwritingRecognitionResponse:
        response = self.client.responses.create(
            model=self.model,
            input=[
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "input_text",
                            "text": (
                                "Transcribe the handwriting in this image. "
                                "Return only the recognized text. If the image "
                                "does not contain readable handwriting, return an empty string."
                            ),
                        },
                        {
                            "type": "input_image",
                            "image_url": request.imageBase64,
                        },
                    ],
                }
            ],
            max_output_tokens=300,
        )

        return HandwritingRecognitionResponse(
            text=response.output_text.strip(),
            confidence=None,
            provider=self.provider_name,
        )
