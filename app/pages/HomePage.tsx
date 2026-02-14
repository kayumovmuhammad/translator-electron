import Header from "../components/Header";
import React, { useRef, useState } from "react";
import Main from "../components/Main";

export default function HomePage() {
    const [selectedLanguage, setSelectedLanguage] = useState<string>("");
    const [targetLanguage, setTargetLanguage] = useState<string>("ru");
    const selectedLanguageRef = useRef<any>(null);
    const targetLanguageRef = useRef<any>(null);

    async function translate(text: string): Promise<string> {
        // @ts-ignore
        const authKey = import.meta.env.VITE_DEEPL_API_KEY;

        try {
            const resp = await window.conveyor.app.fetch("https://api-free.deepl.com/v2/translate", {
                method: "post",
                "headers": {
                    "Authorization": `DeepL-Auth-Key ${authKey}`,
                    "Content-Type": "application/json",
                },
                "body": JSON.stringify({
                    "text": [text],
                    "target_lang": targetLanguage,
                    "source_lang": selectedLanguage ? selectedLanguage : null,
                })
            })
            console.log(resp);
            return resp.translations[0].text;
        } catch (error) {
            console.log(error);
            return `Error: ${error}`;
        }
    }

    return (
        <div className="flex flex-col h-screen px-3 py-2 gap-3">
            <Header selectedLanguage={selectedLanguage} setSelectedLanguage={setSelectedLanguage} targetLanguage={targetLanguage} setTargetLanguage={setTargetLanguage} selectedLanguageRef={selectedLanguageRef} targetLanguageRef={targetLanguageRef} />
            <Main translate={translate} selectedLanguage={selectedLanguage} targetLanguage={targetLanguage} selectedLanguageRef={selectedLanguageRef} targetLanguageRef={targetLanguageRef} />
        </div>
    )
}
