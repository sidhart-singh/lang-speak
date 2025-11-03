import { useEffect, useState } from "react";

const useTranslate = (sourceText: string, selectedLanguage: string): string => {
  const [targetText, setTargetText] = useState<string>("");

  useEffect(() => {
    let cancelled = false;

    if (!sourceText.trim()) {
      setTargetText("");
      return;
    }

    const timeoutId = setTimeout(async () => {
      try {
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sourceText, selectedLanguage }),
        });

        if (!res.ok) throw new Error("translate failed");

        const data = await res.json();
        if (!cancelled) {
          console.log("[useTranslation]", data);
          setTargetText(data.translatedText);
          console.log("[useTranslation]", data);
        }
      } catch (err) {
        console.error("translate error:", err);
        if (!cancelled) setTargetText("");
      }
    }, 500);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [sourceText, selectedLanguage]);

  return targetText;
};

export default useTranslate;
