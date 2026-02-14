import { ArrowRightLeft } from "lucide-react";
import React from "react";

interface props {
    selectedLanguage: string;
    setSelectedLanguage: (language: string) => void;
    targetLanguage: string;
    setTargetLanguage: (language: string) => void;

    selectedLanguageRef: any;
    targetLanguageRef: any;
}

export default function Header({ selectedLanguage, setSelectedLanguage, targetLanguage, setTargetLanguage, selectedLanguageRef, targetLanguageRef, }: props) {

    const languages = [
        { value: "en", label: "English" },
        { value: "es", label: "Spanish" },
        { value: "fr", label: "French" },
        { value: "de", label: "German" },
        { value: "it", label: "Italian" },
        { value: "pt", label: "Portuguese" },
        { value: "ru", label: "Russian" },
        { value: "zh", label: "Chinese" },
        { value: "ja", label: "Japanese" },
        { value: "ko", label: "Korean" },
    ]

    function swapLanguages() {
        if (!selectedLanguage || !targetLanguage) return;
        setSelectedLanguage(targetLanguage);
        setTargetLanguage(selectedLanguage);
    }

    return (
        <div className="flex gap-3">
            <select className="rounded bg-[#2a2c37] text-white p-1 flex-1" value={selectedLanguage} onChange={(e) => setSelectedLanguage(e.target.value)} ref={selectedLanguageRef}>
                <option value={""}>Auto detect</option>
                {languages.map((language) => (
                    <option key={language.value} value={language.value}>
                        {language.label}
                    </option>
                ))}
            </select>

            <button className="text-white rounded bg-[#2a2c37] p-1 active:bg-transparent" onClick={swapLanguages}>
                <ArrowRightLeft />
            </button>

            <select className="rounded bg-[#2a2c37] text-white p-1 flex-1" value={targetLanguage} onChange={(e) => setTargetLanguage(e.target.value)} ref={targetLanguageRef}>
                {languages.map((language) => (
                    <option key={language.value} value={language.value}>
                        {language.label}
                    </option>
                ))}
            </select>

        </div>
    )
}