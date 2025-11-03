"use client";

import { cn, rtfToText } from "@/lib/utils";
import { ChangeEvent, useState } from "react";
import TextArea from "@/components/Inputs/TextArea";
import SpeechTranslation from "@/components/SpeechTranslation/SpeechTranslation";
import { IconVolume } from "@tabler/icons-react";
import FileUpload from "@/components/Inputs/FileUpload";
import useTranslate from "@/hooks/useTranslate";
import LanguageSelector from "@/components/Inputs/LanguageSelector";

const LANGUAGES = ["English", "French", "Spanish", "German", "Chinese"];

export default function Home() {
  const [sourceText, setSourceText] = useState<string>("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("French");
  const [copied, setCopied] = useState<boolean>(false);
  const [favourite, setFavourite] = useState<boolean>(false);

  const targetText = useTranslate(sourceText, selectedLanguage);

  const handleAudioPlayback = (sourceText: string) => {
    const utternace = new SpeechSynthesisUtterance(sourceText);
    window.speechSynthesis.speak(utternace);
  };

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const rtfContent = reader.result as string;
        const text = rtfToText(rtfContent);
        setSourceText(text);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="relative flex h-[50rem] w-full items-center justify-center bg-white dark:bg-black">
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:20px_20px]",
          "[background-image:radial-gradient(#d4d4d4_1px,transparent_1px)]",
          "dark:[background-image:radial-gradient(#404040_1px,transparent_1px)]"
        )}
      />
      {/* Radial gradient for the container to give a faded look */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"></div>
      {/* <div className="relative overflow-hidden h-screen"> */}
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 py-10 sm:py-24">
        <div className="text-center">
          <h1 className="text-4xl sm:text-6xl font-bold text-neutral-200">
            Lingua <span className="text-[#f87315]">Speak</span>
          </h1>
          <p className="mt-3 text-neutral-400">
            LinguaSpeak: Bridging Voices , Connecting Worlds
          </p>

          <div className="mt-7 sm:mt-12 mx-auto max-w-3xl relative">
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 ">
              <div className="relative z-10 flex flex-col space-x-3 p-2 border rounded-lg shadow-lg bg-neutral-900 border-neutral-700 shadow-gray-900/20">
                <TextArea
                  id={"source-language"}
                  placeholder={"Source Language"}
                  value={sourceText}
                  onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
                    setSourceText(e.target.value);
                  }}
                />
                <div className="flex flex-row justify-between w-full">
                  <span className="cursor-pointer flex space-x-2 flex-row">
                    <SpeechTranslation setSourceText={setSourceText} />

                    <IconVolume
                      size={22}
                      onClick={() => handleAudioPlayback(sourceText)}
                    />

                    <FileUpload handleFileUpload={handleFileUpload} />
                  </span>
                  <span className="text-sm pr-4">
                    {sourceText.length} / 2000
                  </span>
                </div>
              </div>
              <div className="relative z-10 flex flex-col space-x-3 p-2 border rounded-lg shadow-lg bg-neutral-900 border-neutral-700 shadow-gray-900/20">
                <TextArea
                  id={"target-language"}
                  placeholder={"Target Language"}
                  value={targetText}
                  onChange={() => {}}
                />
                <div className="flex flex-row justify-between w-full">
                  <span className="cursor-pointer flex flex-row space-x-2 items-center">
                    <LanguageSelector
                      languages={LANGUAGES}
                      selectedLanguage={selectedLanguage}
                      setSelectedLanguage={setSelectedLanguage}
                    />
                    <IconVolume
                      size={22}
                      onClick={() => handleAudioPlayback(targetText)}
                    />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* </div> */}
    </div>
  );
}
