import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { useCountdownTimer } from "../../../../hooks/timer";

import hourglass from "../../../../../assets/img/svg/hourglass.svg";

import style from "./LeaderboardTimer.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly time: number;
};

export const LeaderboardTimer = ({ time, className, ...props }: Props) => {
  const {
    time: { d, h, m },
  } = useCountdownTimer({
    value: time,
    format: { d: "0", h: "0", m: "0", s: "0" },
  });

  return (
    <div
      {...props}
      className={mergeClassNames(style.leaderboardTimer, className)}
    >
      <img src={hourglass} width={18} />

      <span>
        Ends in: {d}d {h}h {m}m
      </span>
    </div>
  );
};
