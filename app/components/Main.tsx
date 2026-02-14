import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import { LoaderCircle } from "lucide-react";

interface Props {
    translate: (text: string) => Promise<string>;
    selectedLanguage: string;
    targetLanguage: string;
    selectedLanguageRef: any;
    targetLanguageRef: any;
}

export default function Main({translate, selectedLanguage, targetLanguage, selectedLanguageRef, targetLanguageRef}: Props) {
    const [textForTranslate, setTextForTranslate] = useState<string>("");
    const [translatedText, setTranslatedText] = useState<string>("");
    const debouncedText = useDebounce(textForTranslate);
    const [ loading, setLoading ] = useState<boolean>(false);

    useEffect(() => {
        if (debouncedText) {
            if (!targetLanguage) {
                targetLanguageRef.current.showPicker();
                setTranslatedText("");
                return;
            }

            translate(debouncedText).then((translatedText) => {
                setTranslatedText(translatedText);
            }).finally(() => {
                setLoading(false);
            });
        } else {
            setTranslatedText("");
        }
    }, [debouncedText, selectedLanguage, targetLanguage]);

    useEffect(() => {
        if (!textForTranslate) {
            setTranslatedText("");
        }
    }, [translatedText]);

    useEffect(() => {
        if (textForTranslate && !!targetLanguage) {
            setLoading(true);
        } else {
            setLoading(false);
        }
    }, [textForTranslate]);

    return (
        <div className="flex-1 flex flex-col gap-3 h-full">
            <textarea autoFocus value={textForTranslate} onChange={(e) => setTextForTranslate(e.target.value)} className="flex-1 bg-[#2a2c37] text-white p-2 rounded" placeholder="Enter text to translate"></textarea>
            <div className="rounded flex-1 bg-[#171920] text-white p-2 overflow-y-auto">{loading ? <div className="flex"><LoaderCircle className="animate-spin" /></div> : translatedText}</div>
        </div>
    )
}