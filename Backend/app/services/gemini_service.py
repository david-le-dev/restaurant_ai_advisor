import google.generativeai as genai
from app.core.config import settings
from app.utils.prompt_builder import build_menu_recommendation_prompt, build_waiter_system_prompt
from app.utils.parser import extract_json_from_text

genai.configure(api_key=settings.GEMINI_API_KEY)


class GeminiService:
    def __init__(self):
        self.model = genai.GenerativeModel("gemini-2.5-flash")

    def chat_as_waiter(self, messages: list[dict], menu_items: list[dict]) -> dict:
        system_prompt = build_waiter_system_prompt(menu_items)

        model = genai.GenerativeModel(
            "gemini-2.5-flash",
            system_instruction=system_prompt
        )

        # Build conversation history (all messages except the last one)
        history = []
        for msg in messages[:-1]:
            role = "user" if msg["role"] == "user" else "model"
            history.append({"role": role, "parts": [msg["content"]]})

        chat = model.start_chat(history=history)
        last_message = messages[-1]["content"]
        response = chat.send_message(last_message)

        if not response or not response.text:
            raise ValueError("Gemini returned empty response")

        parsed = extract_json_from_text(response.text)
        return parsed

    def generate_recommendation(self, user_query: str, menu_items: list[dict]) -> dict:
        prompt = build_menu_recommendation_prompt(user_query, menu_items)
        response = self.model.generate_content(prompt)

        if not response or not response.text:
            raise ValueError("Gemini returned empty response")

        parsed = extract_json_from_text(response.text)

        return {
            "parsed_preferences": {
                "likes": parsed.get("parsed_preferences", {}).get("likes", []),
                "dislikes": parsed.get("parsed_preferences", {}).get("dislikes", []),
                "allergies": parsed.get("parsed_preferences", {}).get("allergies", []),
                "diet": parsed.get("parsed_preferences", {}).get("diet", []),
                "avoid_ingredients": parsed.get("parsed_preferences", {}).get("avoid_ingredients", []),
            },
            "recommended_items": parsed.get("recommended_items", []),
            "avoid_items": parsed.get("avoid_items", [])
        }


gemini_service = GeminiService()
