import os
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import anthropic

app = FastAPI()

# ---- AI client ----
API_KEY = os.getenv("ANTHROPIC_API_KEY")
if not API_KEY:
    raise RuntimeError("ANTHROPIC_API_KEY not set")

client = anthropic.Anthropic(api_key=API_KEY)


# ---- models ----
class ChatRequest(BaseModel):
    prompt: str


class ChatResponse(BaseModel):
    reply: str


# ---- route ----
@app.post("/api/chat", response_model=ChatResponse)
def chat(req: ChatRequest):
    try:
        msg = client.messages.create(
            model="claude-3-5-sonnet-latest",
            max_tokens=300,
            messages=[
                {
                    "role": "user",
                    "content": req.prompt,
                }
            ],
        )

        text = msg.content[0].text.strip()
        return {"reply": text}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
