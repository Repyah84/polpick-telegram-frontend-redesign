import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./LeaderboardFooter.module.scss";
import { LeaderboardPositionColor } from "../leaderboard-position-color/LeaderboardPositionColor";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly rank: number;
  readonly useName: string;
  readonly farm: ReactNode;
};

export const LeaderboardTableFooter = ({
  rank,
  useName,
  farm,
  className,
  ...props
}: Props) => {
  return (
    <div
      className={mergeClassNames(style.leaderboardFooter, className)}
      {...props}
    >
      <div className={style.content}>
        <LeaderboardPositionColor rank={rank} />

        <span className={style.userName}>{useName}</span>

        {farm}
      </div>

      <div className={style.bg}>
        <svg
          viewBox="0 0 339 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M.923 51.274a4 4 0 004 4H308h-2.411 28.235a4 4 0 004-4V4.742a4 4 0 00-4-4h-78.392c-.824 0-1.629.254-2.303.729l-9.169 6.455a4 4 0 01-2.303.729H99.004a4 4 0 01-2.172-.64L86.574 1.381a4 4 0 00-2.172-.64H4.923a4 4 0 00-4 4v46.532z"
            fill="url(#paint0_linear_5091_88773)"
            stroke="url(#paint1_linear_5091_88773)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient
              id="paint0_linear_5091_88773"
              x1={-22.5}
              y1={22}
              x2={413}
              y2={-6.50001}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset={0.222128} stopColor="#000539" />
              <stop offset={1} stopColor="#0095FF" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_5091_88773"
              x1={169.883}
              y1={5.81872}
              x2={169.883}
              y2={56.6773}
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FFB53F" />
              <stop offset={1} stopColor="#410289" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};
