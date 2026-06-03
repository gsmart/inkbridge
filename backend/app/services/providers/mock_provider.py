from app.schemas.handwriting import (
    HandwritingRecognitionRequest,
    HandwritingRecognitionResponse,
)
from app.services.providers.base import RecognitionProvider


class MockRecognitionProvider(RecognitionProvider):
    provider_name = "mock"

    def recognize(
        self,
        request: HandwritingRecognitionRequest,
    ) -> HandwritingRecognitionResponse:
        return HandwritingRecognitionResponse(
            text="Sample recognized text. Replace mock provider with OCR or vision provider later.",
            confidence=None,
            provider=self.provider_name,
        )
