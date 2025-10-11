// app/edit-form/_components/Controller.jsx
"use client";
import React from "react";
import { themes } from "@/app/_data/Themes";

function Controller({ selectedTheme = "light", onChange = () => {} }) {
  return (
    <div>
      <label className="block mb-2 font-medium">Select Theme</label>

      <select
        value={selectedTheme}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border rounded-md p-2"
      >
        {themes.map((t) => (
          <option key={t.key} value={t.key}>
            {t.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Controller;

