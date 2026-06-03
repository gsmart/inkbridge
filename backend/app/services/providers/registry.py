from app.services.providers.base import RecognitionProvider
from app.services.providers.mock_provider import MockRecognitionProvider
from app.services.providers.openai_provider import OpenAIRecognitionProvider
from app.services.providers.paddleocr_provider import PaddleOCRRecognitionProvider

ProviderFactory = type[RecognitionProvider]

PROVIDER_REGISTRY: dict[str, ProviderFactory] = {
    "mock": MockRecognitionProvider,
    "openai": OpenAIRecognitionProvider,
    "paddleocr": PaddleOCRRecognitionProvider,
}

# Future OCR providers should be registered here only after they are implemented
# behind RecognitionProvider and tested with dummy handwriting data.


def get_recognition_provider(provider_name: str) -> RecognitionProvider:
    provider_factory = PROVIDER_REGISTRY.get(provider_name, MockRecognitionProvider)
    return provider_factory()
