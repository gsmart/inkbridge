from abc import ABC, abstractmethod

from app.schemas.handwriting import (
    HandwritingRecognitionRequest,
    HandwritingRecognitionResponse,
)


class RecognitionProvider(ABC):
    """Backend-only interface for handwriting recognition providers."""

    @abstractmethod
    def recognize(
        self,
        request: HandwritingRecognitionRequest,
    ) -> HandwritingRecognitionResponse:
        pass
