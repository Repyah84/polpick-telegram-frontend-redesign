import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";

import style from "./LeaderboardTable.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly tableFooter: ReactNode;
};

export const LeaderboardTable = ({
  children,
  tableFooter,
  className,
  ...props
}: Props) => {
  return (
    <div
      {...props}
      className={mergeClassNames(style.leaderboardTable, className)}
    >
      <div className={style.wrapper}>
        <div className={style.content}>{children}</div>
      </div>

      <div className={style.footer}>{tableFooter}</div>
    </div>
  );
};
