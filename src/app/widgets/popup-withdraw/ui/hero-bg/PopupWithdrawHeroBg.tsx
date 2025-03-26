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
          d="M1 73.5624C1 75.7716 2.79086 77.5624 5 77.5624H75.6116L81.0062 77.6045H263.994L269.388 77.5624H340C342.209 77.5624 344 75.7716 344 73.5624V4.5625C344 2.35336 342.209 0.5625 340 0.5625H286.652C285.655 0.5625 284.694 0.934573 283.958 1.60585L277.467 7.52056C276.73 8.19184 275.769 8.56391 274.773 8.56391H72.2274C71.2308 8.56391 70.27 8.19184 69.5333 7.52057L63.0422 1.60584C62.3055 0.934572 61.3447 0.5625 60.3481 0.5625H5C2.79086 0.5625 1 2.35336 1 4.5625V73.5624Z"
          fill="url(#paint0_radial_7283_206190)"
          fillOpacity="0.4"
          stroke="url(#paint1_linear_7283_206190)"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <radialGradient
            id="paint0_radial_7283_206190"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(173 48.5) rotate(-1.65843) scale(224.594 117.033)"
          >
            <stop offset="0.18" stopColor="#11EFF7" />
            <stop offset="0.505" stopColor="#310666" />
          </radialGradient>
          <linearGradient
            id="paint1_linear_7283_206190"
            x1="184.509"
            y1="0.408216"
            x2="184.509"
            y2="77.7127"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#07C9FF" />
            <stop offset="1" stopColor="#0459F7" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
