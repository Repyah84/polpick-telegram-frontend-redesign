import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./Liner.module.scss";

export const NavBarLiner = ({
  className,
  ...props
}: DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => {
  return (
    <div {...props} className={mergeClassNames(style.navBarLiner, className)}>
      <svg viewBox="0 0 361 4" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M360.328.25H.672l2.999 2.589a3.75 3.75 0 002.45.911H354.88a3.75 3.75 0 002.45-.911L360.328.25z"
          fill="url(#paint0_radial_5221_119800)"
          stroke="url(#paint1_radial_5221_119800)"
          strokeWidth={0.5}
        />
        <defs>
          <radialGradient
            id="paint0_radial_5221_119800"
            cx={0}
            cy={0}
            r={1}
            gradientUnits="userSpaceOnUse"
            gradientTransform="matrix(134.5 0 0 17.3852 182 2)"
          >
            <stop stopColor="#FF6665" />
            <stop offset={0.335} stopColor="#1E11D7" />
            <stop offset={0.67} stopColor="#210050" />
          </radialGradient>

          <radialGradient
            id="paint1_radial_5221_119800"
            cx={0}
            cy={0}
            r={1}
            gradientUnits="userSpaceOnUse"
            gradientTransform="matrix(-81.49996 -.5007 .01144 -1.86138 180.5 .5)"
          >
            <stop stopColor="#D42F55" />
            <stop offset={0.705} stopColor="#1761A7" stopOpacity={0.1} />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
};
