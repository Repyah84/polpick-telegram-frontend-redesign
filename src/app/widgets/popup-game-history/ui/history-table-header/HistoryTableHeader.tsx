import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./HistoryTableHeader.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const HistoryTableHeader = ({ className, ...props }: Props) => {
  return (
    <div
      className={mergeClassNames(style.historyTableHeader, className)}
      {...props}
    >
      <span>Your Guess</span>

      <span>Bet amount</span>

      <span>Result</span>

      <span>Won amount</span>
    </div>
  );
};
