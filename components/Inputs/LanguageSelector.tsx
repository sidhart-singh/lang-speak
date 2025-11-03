import React, { Dispatch, SetStateAction } from "react";
import { IconLanguage } from "@tabler/icons-react";

interface Props {
  selectedLanguage: string;
  setSelectedLanguage: Dispatch<SetStateAction<string>>;
  languages: string[];
}

const LanguageSelector = ({
  languages,
  selectedLanguage,
  setSelectedLanguage,
}: Props) => {
  return (
    <span className="cursor-pointer rounded-full space-x-1 pl-2 bg-black flex items-center flex-row">
      <IconLanguage size={20} />
      <select
        value={selectedLanguage}
        onChange={(e) => setSelectedLanguage(e.target.value)}
      >
        {languages.map((language) => (
          <option key={language} value={language}>
            {language}
          </option>
        ))}
      </select>
    </span>
  );
};

export default LanguageSelector;
