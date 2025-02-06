import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./HeroBgDescription.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const HeroBgDescription = ({ className, ...props }: Props) => {
  return (
    <div
      className={mergeClassNames(style.heroBgDescription, className)}
      {...props}
    >
      <svg viewBox="0 0 272 199" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M.797 194.044a4 4 0 004 4h52.871a4 4 0 003.165-1.554l3.016-3.901a4 4 0 013.165-1.554h138.038c1.238 0 2.407.574 3.164 1.554l3.017 3.901a3.999 3.999 0 003.164 1.554h52.871a4 4 0 004-4V8.615a4 4 0 00-4-4h-49.302a4 4 0 01-1.925-.493l-5.126-2.814a4 4 0 00-1.925-.494H63.076a4 4 0 00-1.925.494l-5.126 2.814a4 4 0 01-1.925.493H4.797a4 4 0 00-4 4v185.429z"
          stroke="url(#paint0_linear_5016_25912)"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient
            id="paint0_linear_5016_25912"
            x1={136.04}
            y1={4.22766}
            x2={136.04}
            y2={198.421}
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
