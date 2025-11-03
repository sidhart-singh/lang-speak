import React, { ChangeEvent } from "react";
import { IconPaperclip } from "@tabler/icons-react";

interface Props {
  handleFileUpload: (event: ChangeEvent<HTMLInputElement>) => void;
}

const FileUpload = ({ handleFileUpload }: Props) => {
  return (
    <label htmlFor="file-upload" className="cursor-pointer">
      <IconPaperclip size={21} />
      <input
        type="file"
        id="file-upload"
        accept="image/*"
        onChange={handleFileUpload}
        className="hidden"
      />
    </label>
  );
};

export default FileUpload;
