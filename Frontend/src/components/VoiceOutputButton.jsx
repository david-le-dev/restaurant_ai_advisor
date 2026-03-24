"use client";

import { useEffect, useState } from "react";

export default function VoiceOutputButton({ text, language = "en-US" }) {
  const [isSupported, setIsSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    setIsSupported(Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance));

    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSpeak = () => {
    if (!isSupported || !text) {
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.lang = language;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  if (!isSupported) {
    return (
      <button type="button" className="btn-secondary" disabled>
        Voice Output Unavailable
      </button>
    );
  }

  return (
    <button type="button" className="btn-secondary" onClick={handleSpeak} disabled={!text}>
      {isSpeaking ? "Stop Reading" : "Read Summary"}
    </button>
  );
}
