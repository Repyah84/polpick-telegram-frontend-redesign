import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./LeaderboardPositionColor.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly rank: number;
};

export const LeaderboardPositionColor = ({
  rank,
  className,
  ...props
}: Props) => {
  return (
    <span
      has-rank={rank.toString()}
      className={mergeClassNames(style.leaderboardPositionColor, className)}
      {...props}
    >
      #{rank}
      <span className={style.cost}>1</span>
    </span>
  );
};
