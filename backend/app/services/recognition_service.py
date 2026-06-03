import os

from app.schemas.handwriting import (
    HandwritingRecognitionRequest,
    HandwritingRecognitionResponse,
)
from app.services.providers.registry import get_recognition_provider


DEFAULT_RECOGNITION_PROVIDER = "mock"


def recognize_handwriting(
    request: HandwritingRecognitionRequest,
) -> HandwritingRecognitionResponse:
    provider_name = get_configured_provider_name()
    provider = get_recognition_provider(provider_name)
    return provider.recognize(request)


def get_configured_provider_name() -> str:
    return os.getenv("RECOGNITION_PROVIDER", DEFAULT_RECOGNITION_PROVIDER).strip().lower()
