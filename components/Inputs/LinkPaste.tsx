import { IconLink } from "@tabler/icons-react";
import { label } from "motion/react-client";
import React, { ChangeEvent } from "react";

interface Props {
  handleLinkPaste: (event: ChangeEvent<HTMLInputElement>) => void;
}

const LinkPaste = ({ handleLinkPaste }: Props) => {
  return (
    <label htmlFor="link-input" className="cursor-pointer">
      <IconLink size={21} />
      <input
        id="link-input"
        type="text"
        className="hidden"
        onChange={handleLinkPaste}
      />
    </label>
  );
};

export default LinkPaste;
