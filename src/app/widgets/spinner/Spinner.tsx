import { DetailedHTMLProps } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { SixDotsScale } from "react-svg-spinners";

import style from "./Spinner.module.scss";

type Props = DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;
export const SpinnerWidget = ({ className, ...props }: Props) => {
  return (
    <div className={mergeClassNames(style.spinner, className)} {...props}>
      <SixDotsScale color="hsla(180, 100%, 50%, 1)" width={60} height={60} />
    </div>
  );
};
