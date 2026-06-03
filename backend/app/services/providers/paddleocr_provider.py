import base64
import os
import tempfile
from functools import lru_cache
from pathlib import Path
from typing import Optional, Tuple

from app.schemas.handwriting import (
    HandwritingRecognitionRequest,
    HandwritingRecognitionResponse,
)
from app.services.providers.base import RecognitionProvider


class PaddleOCRRecognitionProvider(RecognitionProvider):
    provider_name = "paddleocr"

    def recognize(
        self,
        request: HandwritingRecognitionRequest,
    ) -> HandwritingRecognitionResponse:
        image_path = _write_data_url_to_temp_file(request.imageBase64)

        try:
            result = _get_ocr().predict(str(image_path))
            text, confidence = _extract_text_and_confidence(result)
        finally:
            image_path.unlink(missing_ok=True)

        return HandwritingRecognitionResponse(
            text=text,
            confidence=confidence,
            provider=self.provider_name,
        )


@lru_cache(maxsize=1)
def _get_ocr():
    cache_home = Path(__file__).resolve().parents[3] / ".paddlex-cache"
    cache_home.mkdir(parents=True, exist_ok=True)
    os.environ.setdefault("PADDLE_PDX_CACHE_HOME", str(cache_home))

    try:
        from paddleocr import PaddleOCR
    except ImportError as error:
        raise ValueError(
            "PaddleOCR is not installed. Install backend/requirements-paddleocr.txt first."
        ) from error

    return PaddleOCR(
        use_doc_orientation_classify=False,
        use_doc_unwarping=False,
        use_textline_orientation=False,
    )


def _write_data_url_to_temp_file(image_base64: str) -> Path:
    _, _, encoded_image = image_base64.partition(",")
    image_bytes = base64.b64decode(encoded_image or image_base64)

    with tempfile.NamedTemporaryFile(delete=False, suffix=".png") as image_file:
        image_file.write(image_bytes)
        return Path(image_file.name)


def _extract_text_and_confidence(result) -> Tuple[str, Optional[float]]:
    texts: list[str] = []
    scores: list[float] = []

    for item in result:
        data = _extract_result_data(item)
        if not data:
            continue

        rec_texts = data.get("rec_texts")
        if isinstance(rec_texts, list):
            texts.extend(str(text).strip() for text in rec_texts if str(text).strip())

        rec_text = data.get("rec_text")
        if isinstance(rec_text, str) and rec_text.strip():
            texts.append(rec_text.strip())

        rec_scores = data.get("rec_scores")
        if hasattr(rec_scores, "tolist"):
            rec_scores = rec_scores.tolist()
        if isinstance(rec_scores, list):
            scores.extend(float(score) for score in rec_scores if score is not None)

        rec_score = data.get("rec_score")
        if rec_score is not None:
            scores.append(float(rec_score))

    confidence = sum(scores) / len(scores) if scores else None
    return " ".join(texts), confidence


def _extract_result_data(item):
    if isinstance(item, dict):
        return item.get("res", item)

    item_json = getattr(item, "json", None)
    if callable(item_json):
        item_json = item_json()
    if isinstance(item_json, dict):
        return item_json.get("res", item_json)

    item_res = getattr(item, "res", None)
    if isinstance(item_res, dict):
        return item_res

    return None
