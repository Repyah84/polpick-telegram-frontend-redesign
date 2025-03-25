import { forwardRef, LegacyRef } from "react";
import { formatPrice } from "../../../../../utils/format-price";

export const PriceLineWithLabel = forwardRef<
  SVGLineElement,
  {
    selectedPrice?: number;
    selectedPriceBlockRef: LegacyRef<SVGSVGElement> | undefined;
    selectedRef: LegacyRef<SVGLineElement> | undefined;
  }
>(({ selectedPrice, selectedPriceBlockRef, selectedRef }, ref) => {
  return (
    <g>
      <line ref={ref} stroke="#ECF3FF" />
      <line ref={selectedRef} stroke="#ECF3FF" />

      <g>
        <svg
          ref={selectedPriceBlockRef}
          width="59"
          height="23"
          viewBox="0 0 59 23"
          fill="none"
        >
          <path
            d="M1 9C1 4.58172 4.58172 1 9 1H50C54.4183 1 58 4.58172 58 9V14C58 18.4183 54.4183 22 50 22H9C4.58172 22 1 18.4183 1 14V9Z"
            fill="url(#paint0_linear_33_1944)"
            stroke="url(#paint1_linear_33_1964)"
          />
          <text
            x="50%"
            y="50%"
            dominantBaseline="middle"
            textAnchor="middle"
            fill="#ECF3FF"
            fontWeight={"600"}
            fontSize={9}
          >
            {formatPrice(selectedPrice ?? 0)}
          </text>
          <defs>
            <linearGradient
              id="paint0_linear_33_1944"
              x1="19.4083"
              y1="1.82895"
              x2="22.9736"
              y2="23.8366"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="transparent" stopOpacity="1" />
              <stop offset="1" stopColor="transparent" stopOpacity="1" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_33_1964"
              x1="1"
              y1="1"
              x2="6.20699"
              y2="31.3278"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#ECF3FF" />
              <stop offset="1" stopColor="#ECF3FF" stopOpacity="0.4" />
            </linearGradient>
          </defs>
        </svg>
      </g>
    </g>
  );
});
