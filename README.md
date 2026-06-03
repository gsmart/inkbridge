# InkBridge

![InkBridge demo](assets/inkbridge-demo.png)

Handwriting input, captured cleanly and bridged into digital text.

InkBridge is a standalone handwriting capture and recognition POC with a React frontend, FastAPI backend, and provider-based recognition architecture.

## Architecture

- `frontend/`: Next.js, React, TypeScript using the App Router.
- `backend/`: FastAPI service with pluggable recognition providers.

Recognition providers are selected in the backend, keeping the frontend provider-agnostic.

## Recognition Providers

Provider selection is backend-only and controlled by:

```txt
RECOGNITION_PROVIDER=mock
```

Available providers:

- `mock`: default local mock provider.
- `openai`: OpenAI vision provider.
- `paddleocr`: optional local OCR provider.

OpenAI setup:

```txt
RECOGNITION_PROVIDER=openai
OPENAI_API_KEY=your_key_here
OPENAI_VISION_MODEL=gpt-4.1-mini
```

Optional PaddleOCR setup:

```sh
cd backend
source .venv/bin/activate
pip install -r requirements-paddleocr.txt
python -m pip install paddlepaddle==3.2.0 -i https://www.paddlepaddle.org.cn/packages/stable/cpu/
```

Then set:

```txt
RECOGNITION_PROVIDER=paddleocr
PADDLE_PDX_CACHE_HOME=.paddlex-cache
```

Provider credentials should live in `backend/.env` and must not be exposed to the frontend.

## One-Command Setup

From the repository root:

```sh
npm run setup
```

This cross-platform setup command installs frontend dependencies, creates `backend/.venv`, installs backend dependencies, and creates `backend/.env` from the example if it does not already exist.

Optional local PaddleOCR setup:

```sh
npm run setup:paddleocr
```

That command is heavier because it installs PaddleOCR, PaddlePaddle, and local OCR model dependencies. Use it only when you want `RECOGNITION_PROVIDER=paddleocr`.

## Frontend Setup

```sh
cd frontend
npm install
npm run dev
```

The frontend runs at:

```txt
http://localhost:3000
```

## Backend Setup

```sh
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The backend runs at:

```txt
http://localhost:8000
```

Health check:

```sh
curl http://localhost:8000/health
```

## Local Development

Run the frontend and backend in separate terminals.
