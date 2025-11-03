import { Icon, IconProps } from "@tabler/icons-react";
import React, {
  ForwardRefExoticComponent,
  MouseEventHandler,
  RefAttributes,
} from "react";

interface Props {
  Icon: Icon;
  onClick: MouseEventHandler<HTMLSpanElement>;
}

const IconButton = ({ Icon, onClick }: Props) => {
  return (
    <span
      className="cursor-pointer flex items-center space-x-2"
      onClick={onClick}
    >
      <Icon size={22} />
    </span>
  );
};

export default IconButton;
