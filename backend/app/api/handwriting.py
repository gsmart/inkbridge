from fastapi import APIRouter, HTTPException

from app.schemas.handwriting import (
    HandwritingRecognitionRequest,
    HandwritingRecognitionResponse,
)
from app.services.recognition_service import recognize_handwriting

router = APIRouter(prefix="/api/handwriting", tags=["handwriting"])


@router.post("/recognize", response_model=HandwritingRecognitionResponse)
def recognize(
    request: HandwritingRecognitionRequest,
) -> HandwritingRecognitionResponse:
    if not request.imageBase64:
        raise HTTPException(status_code=422, detail="imageBase64 is required")

    try:
        return recognize_handwriting(request)
    except ValueError as error:
        raise HTTPException(status_code=500, detail=str(error)) from error
