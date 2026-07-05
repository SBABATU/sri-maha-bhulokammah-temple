"use client";

import { useState } from "react";

export default function LanguageSwitcher() {

    const [language, setLanguage] = useState("English");

    return (

        <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="
                border
                rounded-lg
                px-3
                py-2
                bg-white
                text-sm
            "
        >

            <option>English</option>

            <option>తెలుగు</option>

            <option>தமிழ்</option>

        </select>

    );

}