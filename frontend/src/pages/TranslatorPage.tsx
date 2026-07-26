// TranslatorPage.tsx
// This page lets the user type text, pick a target language, and get an AI-translated result.
// It only contains: input textbox, language selector, translate button, and output textbox.

import { useState } from "react";

// List of languages we support for translation.
// The "code" values match the language codes expected by the AI model (M2M100) on the backend.
const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "hi", name: "Hindi" },
  { code: "zh", name: "Chinese" },
  { code: "ja", name: "Japanese" },
  { code: "ar", name: "Arabic" },
  { code: "ru", name: "Russian" },
  { code: "pt", name: "Portuguese" },
  { code: "te", name: "Telugu" },
  { code: "ta", name: "Tamil" },
];

function TranslatorPage() {
  // Text the user types into the input box
  const [inputText, setInputText] = useState("");

  // Target language selected by the user (defaults to English)
  const [targetLang, setTargetLang] = useState("en");

  // Translated text returned from the backend, shown in the output box
  const [outputText, setOutputText] = useState("");

  // Tracks whether we are currently waiting for the backend response
  const [isLoading, setIsLoading] = useState(false);

  // Stores any error message to show the user if something goes wrong
  const [error, setError] = useState("");

  // Called when the user clicks the "Translate" button
  const handleTranslate = async () => {
    // Don't send empty requests
    if (!inputText.trim()) {
      setError("Please enter some text to translate.");
      return;
    }

    setIsLoading(true);
    setError("");
    setOutputText("");

    try {
      // Send the text and target language to our FastAPI backend
      const response = await fetch("http://localhost:8000/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: inputText,
          target_lang: targetLang,
        }),
      });

      if (!response.ok) {
        throw new Error("Translation request failed. Please try again.");
      }

      const data = await response.json();
      setOutputText(data.translated_text);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-xl space-y-4">
        {/* Input textbox */}
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type text to translate..."
          rows={5}
          className="w-full resize-none rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
        />

        {/* Language selector + Translate button, side by side */}
        <div className="flex items-center gap-3">
          <select
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
            className="rounded-lg border border-gray-300 p-2 text-sm focus:border-blue-500 focus:outline-none"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>

          <button
            onClick={handleTranslate}
            disabled={isLoading}
            className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Translating..." : "Translate"}
          </button>
        </div>

        {/* Error message, only shown if something went wrong */}
        {error && <p className="text-sm text-red-600">{error}</p>}

        {/* Output textbox (read-only, shows the translated result) */}
        <textarea
          value={outputText}
          readOnly
          placeholder="Translation will appear here..."
          rows={5}
          className="w-full resize-none rounded-lg border border-gray-300 bg-gray-50 p-3 focus:outline-none"
        />
      </div>
    </div>
  );
}

export default TranslatorPage;