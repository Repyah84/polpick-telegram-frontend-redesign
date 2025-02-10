import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./WalletConnectBg.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const WalletConnectBg = ({ className, ...props }: Props) => {
  return (
    <div
      className={mergeClassNames(style.walletConnectBg, className)}
      {...props}
    >
      <svg viewBox="0 0 265 66" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M1.155 61.38a4 4 0 004 4h51.757a4 4 0 002.5-.877l1.941-1.554a4 4 0 012.5-.877h137.381c.909 0 1.79.31 2.5.877l1.941 1.554a3.999 3.999 0 002.499.877h51.757a4 4 0 004-4V5.02a4 4 0 00-4-4h-47.132a4.003 4.003 0 00-2.821 1.163l-4.387 4.361a3.999 3.999 0 01-2.82 1.164H62.316a4 4 0 01-2.82-1.164l-4.388-4.361a4 4 0 00-2.82-1.163H5.155a4 4 0 00-4 4v56.36z"
          fill="#000C57"
          stroke="url(#paint0_linear_5018_33667)"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient
            id="paint0_linear_5018_33667"
            x1={132.551}
            y1={0.890572}
            x2={132.551}
            y2={65.506}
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
