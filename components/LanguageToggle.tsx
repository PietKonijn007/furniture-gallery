"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2 bg-[#faf8f5] border-2 border-[#d4af37]/30 rounded-full p-1">
      <button
        onClick={() => setLanguage("en")}
        className={`px-3 py-2 rounded-full font-serif text-sm transition-all duration-300 ${
          language === "en"
            ? "bg-[#d4af37] text-white shadow-md"
            : "text-[#5a4a3a] hover:text-[#d4af37]"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("nl")}
        className={`px-3 py-2 rounded-full font-serif text-sm transition-all duration-300 ${
          language === "nl"
            ? "bg-[#d4af37] text-white shadow-md"
            : "text-[#5a4a3a] hover:text-[#d4af37]"
        }`}
      >
        NL
      </button>
      <button
        onClick={() => setLanguage("fr")}
        className={`px-3 py-2 rounded-full font-serif text-sm transition-all duration-300 ${
          language === "fr"
            ? "bg-[#d4af37] text-white shadow-md"
            : "text-[#5a4a3a] hover:text-[#d4af37]"
        }`}
      >
        FR
      </button>
    </div>
  );
}
