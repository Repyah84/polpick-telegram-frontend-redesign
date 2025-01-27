import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";

import style from "./Box.module.scss";

interface Props
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  readonly boxColor:
    | "blue"
    | "orange"
    | "orangeDark"
    | "green"
    | "red"
    | "darkBlue"
    | "darkGreen"
    | "outline"
    | "dark"
    | "darkBlueX"
    | "orangeDarkX"
    | "white"
    | "psychotic"
    | "blueWhite"
    | "blueWhiteX"
    | "greyDark"
    | "blueLight";
  readonly boxContent: ReactNode;
}

export const BoxComponent = ({
  boxColor,
  className,
  boxContent,
  ...props
}: Props) => {
  return (
    <div
      {...props}
      has-color={boxColor}
      className={mergeClassNames(style.boxComponent, className)}
    >
      {boxContent}
    </div>
  );
};
