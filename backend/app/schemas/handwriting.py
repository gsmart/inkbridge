from typing import Optional

from pydantic import BaseModel


class HandwritingRecognitionRequest(BaseModel):
    imageBase64: Optional[str] = None


class HandwritingRecognitionResponse(BaseModel):
    text: str
    confidence: Optional[float] = None
    provider: str
