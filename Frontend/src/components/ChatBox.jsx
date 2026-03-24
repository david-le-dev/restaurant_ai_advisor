"use client";

import { useEffect, useRef, useState } from "react";
import RecommendationCard from "@/components/RecommendationCard";
import VoiceInputButton from "@/components/VoiceInputButton";
import { chatWithWaiter } from "@/services/aiService";

const WAITER_GREETING =
  "Hello! I'm Alex, your waiter today. What are you in the mood for? " +
  "Feel free to tell me your food preferences, and let me know if you have any allergies or dietary restrictions!";

const languageOptions = [
  { value: "en-US", label: "English" },
  { value: "vi-VN", label: "Tiếng Việt" },
  { value: "zh-CN", label: "中文" },
  { value: "es-CL", label: "Español" }
];

export default function ChatBox() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: WAITER_GREETING, recommendations: null }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("vi-VN");
  const [recognitionSupported, setRecognitionSupported] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      setRecognitionSupported(Boolean(SpeechRecognition));
    }
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg = { role: "user", content: trimmed, recommendations: null };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const apiMessages = updatedMessages.map((m) => ({ role: m.role, content: m.content }));
      const result = await chatWithWaiter(apiMessages);

      const assistantMsg = {
        role: "assistant",
        content: result.message || "I'm sorry, I didn't catch that. Could you say it again?",
        recommendations:
          result.has_recommendations
            ? {
                recommended_items: result.recommended_items || [],
                avoid_items: result.avoid_items || []
              }
            : null
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setError(err.message || "Could not reach the waiter. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleVoiceResult = (payload) => {
    const transcript = payload?.text || "";
    if (transcript.trim()) {
      setInput(transcript.trim());
      setError("");
    }
  };

  const handleNewConversation = () => {
    setMessages([{ role: "assistant", content: WAITER_GREETING, recommendations: null }]);
    setInput("");
    setError("");
  };

  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 220px)", minHeight: "520px" }}>
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto space-y-4 p-4 rounded-xl border border-slate-200 bg-white mb-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className="max-w-[80%] space-y-3">
              {/* Bubble */}
              <div
                className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-teal-600 text-white rounded-br-none"
                    : "bg-slate-100 text-slate-900 rounded-bl-none"
                }`}
              >
                {msg.role === "assistant" && (
                  <p className="text-xs font-bold text-teal-700 mb-1">Alex (Waiter)</p>
                )}
                <p>{msg.content}</p>
              </div>

              {/* Recommendation cards below waiter bubble */}
              {msg.recommendations && (
                <div className="space-y-3">
                  {msg.recommendations.recommended_items?.length > 0 && (
                    <RecommendationCard
                      title="Recommended for you"
                      items={msg.recommendations.recommended_items}
                      type="good"
                      emptyMessage="No recommendations yet."
                    />
                  )}
                  {msg.recommendations.avoid_items?.length > 0 && (
                    <RecommendationCard
                      title="Items to avoid"
                      items={msg.recommendations.avoid_items}
                      type="avoid"
                      emptyMessage="No items to avoid."
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-100 rounded-2xl rounded-bl-none px-4 py-3">
              <p className="text-xs font-bold text-teal-700 mb-2">Alex (Waiter)</p>
              <div className="flex gap-1 items-center">
                <span
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0ms" }}
                />
                <span
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: "150ms" }}
                />
                <span
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: "300ms" }}
                />
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Error */}
      {error && (
        <div className="mb-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Input area */}
      <div className="card space-y-3">
        <form onSubmit={handleSubmit} className="flex gap-3 items-end">
          <textarea
            className="input flex-1 min-h-[56px] max-h-32 resize-y"
            placeholder="Tell me what you'd like to eat... (Enter to send, Shift+Enter for new line)"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setError("");
            }}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <div className="flex flex-col gap-2 shrink-0">
            <button
              type="submit"
              className="btn-primary"
              disabled={loading || !input.trim()}
            >
              Send
            </button>
            {recognitionSupported && (
              <VoiceInputButton
                disabled={loading}
                language={selectedLanguage}
                onTranscript={handleVoiceResult}
                onError={(msg) => setError(msg)}
                onStatusChange={() => {}}
              />
            )}
          </div>
        </form>

        <div className="flex flex-wrap items-center gap-3">
          <select
            className="input text-sm py-1.5 w-auto"
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            disabled={loading}
          >
            {languageOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn-secondary text-sm"
            onClick={handleNewConversation}
            disabled={loading}
          >
            New conversation
          </button>
          <p className="text-xs text-slate-400 ml-auto">
            {messages.length - 1} message{messages.length - 1 !== 1 ? "s" : ""} sent
          </p>
        </div>
      </div>
    </div>
  );
}
