"use client";

import { useEffect, useRef, useState } from "react";

export default function VoiceInputButton({
  onTranscript,
  onError,
  onStatusChange,
  disabled = false,
  language = "en-US"
}) {
  const recognitionRef = useRef(null);
  const [isSupported, setIsSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      onStatusChange?.("listening");
    };

    recognition.onresult = (event) => {
      const result = event.results?.[0]?.[0];
      const transcript = result?.transcript?.trim();
      const confidence = typeof result?.confidence === "number" ? result.confidence : null;

      if (transcript) {
        onTranscript({
          text: transcript,
          confidence
        });
        onStatusChange?.("done");
        return;
      }

      onError("No speech was captured from the microphone. Please try again.");
      onStatusChange?.("error");
    };

    recognition.onerror = (event) => {
      const errorMessages = {
        "audio-capture": "No microphone was found. Please check your device.",
        "not-allowed": "Microphone access is blocked. Please allow permission and try again.",
        "no-speech": "No speech was detected. Please speak clearly and try again.",
        aborted: "Voice input stopped before it finished.",
        network: "Browser speech recognition could not connect to the network."
      };

      onError(errorMessages[event.error] || "Voice input failed. Please try again.");
      onStatusChange?.("error");
    };

    recognition.onend = () => {
      setIsListening(false);
      onStatusChange?.("idle");
    };

    recognitionRef.current = recognition;
    setIsSupported(true);

    return () => {
      recognition.stop();
    };
  }, [language, onError, onStatusChange, onTranscript]);

  const handleClick = () => {
    if (!recognitionRef.current || disabled) {
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      return;
    }

    onError("");
    recognitionRef.current.start();
  };

  if (!isSupported) {
    return (
      <button type="button" className="btn-secondary" disabled>
        Mic Unavailable
      </button>
    );
  }

  return (
    <button
      type="button"
      className={isListening ? "btn-danger" : "btn-secondary"}
      onClick={handleClick}
      disabled={disabled}
    >
      {isListening ? "Stop Listening" : "Use Microphone"}
    </button>
  );
}
