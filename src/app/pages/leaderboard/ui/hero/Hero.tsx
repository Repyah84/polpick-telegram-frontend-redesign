import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { BoxComponent } from "../../../../components/box/Box";

import alien from "../../../../../assets/img/webp/alien-with-chest.webp";

import style from "./Hero.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly maxWinPrise: string;
};

export const LeaderBoardHero = ({
  maxWinPrise,
  className,
  ...props
}: Props) => {
  return (
    <div
      {...props}
      className={mergeClassNames(style.leaderBoardHero, className)}
    >
      <BoxComponent
        boxColor="dark"
        boxContent={
          <div className={style.heroContent}>
            <div className={style.svgContainer}>
              <svg
                viewBox="0 0 324 89"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M.923 83.91a4 4 0 004 4h19.925a4 4 0 002.367-.775l8.412-6.175a4 4 0 012.367-.776H287.68c1.008 0 1.979.38 2.718 1.066l6.039 5.595a4.002 4.002 0 002.719 1.065h19.667a4 4 0 004-4V5.135a4 4 0 00-4-4H259.41c-.811 0-1.602.246-2.27.706l-6.191 4.265a4.002 4.002 0 01-2.269.706H75.068a4 4 0 01-2.27-.706l-6.19-4.265a4 4 0 00-2.27-.706H4.923a4 4 0 00-4 4V83.91z"
                  fill="url(#paint0_linear_5091_88631)"
                  stroke="url(#paint1_linear_5091_88631)"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_5091_88631"
                    x1={237.031}
                    y1={13.6574}
                    x2={86.7169}
                    y2={13.6574}
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop />
                    <stop offset={0.755} stopColor="#13033D" />
                  </linearGradient>
                  <linearGradient
                    id="paint1_linear_5091_88631"
                    x1={162}
                    y1={-23.5}
                    x2={161.883}
                    y2={89.1075}
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#FF078F" />
                    <stop offset={1} stopColor="#0459F7" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className={style.content}>
              <div className={style.imageContainer}>
                <img className={style.image} src={alien} />
              </div>

              <div className={style.description}>
                <span className={style.textPrimary}>
                  Be in top {maxWinPrise}
                  <span className={style.cast}>1</span>
                </span>

                <span>to win a prize </span>
              </div>
            </div>
          </div>
        }
      />
    </div>
  );
};
