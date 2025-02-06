import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./PopupWithdrawHeroBg.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const PopupWithdrawHeroBg = ({ className, ...props }: Props) => {
  return (
    <div
      className={mergeClassNames(style.popupWithdrawHeroBg, className)}
      {...props}
    >
      <svg viewBox="0 0 345 79" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M1 73.562a4 4 0 004 4h70.612l5.394.043h182.988l5.394-.043H340a4 4 0 004-4v-69a4 4 0 00-4-4h-53.348c-.997 0-1.958.373-2.694 1.044l-6.491 5.915a4.002 4.002 0 01-2.694 1.043H72.227a4 4 0 01-2.694-1.043l-6.49-5.915A4 4 0 0060.347.562H5a4 4 0 00-4 4v69z"
          fill="url(#paint0_linear_5018_39909)"
          stroke="url(#paint1_linear_5018_39909)"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient
            id="paint0_linear_5018_39909"
            x1={202}
            y1={-52.9374}
            x2={181.788}
            y2={134.623}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset={0.045} stopColor="#11EFF7" />
            <stop offset={0.59} stopColor="#040048" />
          </linearGradient>
          <linearGradient
            id="paint1_linear_5018_39909"
            x1={184.509}
            y1={0.408216}
            x2={184.509}
            y2={77.7127}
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
