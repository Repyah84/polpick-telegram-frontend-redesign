import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./HeroBg.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const HeroBg = ({ className, ...props }: Props) => {
  return (
    <div className={mergeClassNames(style.HeroBg, className)} {...props}>
      <svg viewBox="0 0 297 67" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M1 62.191a4 4 0 004 4h58.807a4 4 0 002.344-.758l2.536-1.834a4 4 0 012.344-.759h154.623a4 4 0 012.343.759l2.537 1.834a4 4 0 002.344.758h58.807a4 4 0 004-4V5a4 4 0 00-4-4h-53.66a4 4 0 00-2.673 1.024l-5.264 4.727a4 4 0 01-2.672 1.023H69.269a4 4 0 01-2.673-1.023l-5.264-4.727A4 4 0 0058.66 1H5a4 4 0 00-4 4v57.191z"
          fill="url(#paint0_linear_5016_23495)"
          stroke="url(#paint1_linear_5016_23495)"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient
            id="paint0_linear_5016_23495"
            x1={145.5}
            y1={-78}
            x2={146}
            y2={114.5}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset={0.263536} stopColor="#4C0057" />
            <stop offset={0.57} stopColor="#8A0068" />
            <stop offset={0.755} stopColor="#FF7C04" />
          </linearGradient>
          <linearGradient
            id="paint1_linear_5016_23495"
            x1={148.351}
            y1={0.869377}
            x2={148.351}
            y2={66.3185}
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#07C9FF" />
            <stop offset={1} stopColor="#0459F7" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
