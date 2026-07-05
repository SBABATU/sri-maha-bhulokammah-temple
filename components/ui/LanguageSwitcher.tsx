"use client";

import { useState } from "react";

const languages = [
  { code: "en", label: "🇬🇧 EN" },
  { code: "ta", label: "🇮🇳 தமிழ்" },
  { code: "te", label: "🇮🇳 తెలుగు" },
];

export default function LanguageSwitcher() {
  const [language, setLanguage] = useState("en");

  return (
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value)}
      className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
    >
      {languages.map((lang) => (
        <option key={lang.code} value={lang.code}>
          {lang.label}
        </option>
      ))}
    </select>
  );
}