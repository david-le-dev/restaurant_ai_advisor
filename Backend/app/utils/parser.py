import json
import re


def extract_json_from_text(text: str) -> dict:
    try:
        return json.loads(text)
    except Exception:
        pass

    match = re.search(r"\{.*\}", text, re.DOTALL)
    if match:
        json_text = match.group(0)
        return json.loads(json_text)

    raise ValueError("Could not parse JSON from Gemini response")