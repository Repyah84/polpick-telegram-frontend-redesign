import { forwardRef } from "react";

export const FlagLine = forwardRef<SVGSVGElement, { isFinish?: boolean }>(
  ({ isFinish = false }, ref) => {
    return (
      <svg
        ref={ref}
        y={12}
        width="260"
        height="190"
        viewBox="0 0 220 220"
        fill="none"
      >
        {!isFinish ? (
          <>
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M7 21v-7M7 14s1-1 4-1 5 2 8 2 4-1 4-1V2s-1 1-4 1-5-2-8-2-4 1-4 1v12z"
            ></path>
            <path stroke="currentColor" strokeWidth="2" d="M7 18L7 204"></path>
            <g filter="url(#filter0_b_0_1)">
              <circle
                cx="7"
                cy="210"
                r="6"
                stroke="currentColor"
                strokeWidth="2"
              ></circle>
            </g>
            <defs>
              <filter
                id="filter0_b_0_1"
                width="106"
                height="106"
                x="-46"
                y="157"
                colorInterpolationFilters="sRGB"
                filterUnits="userSpaceOnUse"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feGaussianBlur
                  in="BackgroundImageFix"
                  stdDeviation="23"
                ></feGaussianBlur>
                <feComposite
                  in2="SourceAlpha"
                  operator="in"
                  result="effect1_backgroundBlur_0_1"
                ></feComposite>
                <feBlend
                  in="SourceGraphic"
                  in2="effect1_backgroundBlur_0_1"
                  result="shape"
                ></feBlend>
              </filter>
            </defs>
          </>
        ) : (
          <>
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M7 14s1-1 4-1 5 2 8 2 4-1 4-1V2s-1 1-4 1-5-2-8-2-4 1-4 1v12z"
            ></path>
            <path
              fill="currentColor"
              d="M20.362 6.911c1.037-.18 2.026-.53 3.001-.92V2.007c-1.113.508-2.094.867-3 1.09v3.813zM16.823 3.28c-.8-.14-1.546-.388-2.278-.633-.424-.141-.84-.281-1.262-.397v3.455c1.17.335 2.286.807 3.54 1.09V3.28z"
            ></path>
            <path
              fill="currentColor"
              d="M13.284 5.706c-1.401-.403-2.394-.448-3.54-.276V2A8.472 8.472 0 007 2.815v3.409c.647-.29 1.458-.55 2.285-.713l.46-.081v3.678c-.926.098-1.834.285-2.745.557v3.68a9.813 9.813 0 012.744-.74V9.107c1.5-.16 2.528-.069 3.54.165v3.501c.723.15 1.406.367 2.072.58.492.157.973.31 1.467.437v-3.427c-1.165-.33-2.285-.809-3.54-1.091V5.706zM20.363 6.916c-1.17.202-2.286.176-3.54-.111v3.56c1.226.35 2.14.424 3.116.329l.422-.053v3.36c1.028-.182 2.02-.611 3.003-1.294V9.72c-.792.392-1.904.751-3.001.916v-3.72z"
            ></path>
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M7 21v-7"
            ></path>
            <path stroke="currentColor" strokeWidth="2" d="M7 20L7 204"></path>
            <g filter="url(#filter0_b_1041_9473)">
              <circle
                cx="7"
                cy="210"
                r="6"
                stroke="currentColor"
                strokeWidth="2"
              ></circle>
            </g>
            <circle cx="7" cy="210" r="2" fill="currentColor"></circle>
            <defs>
              <filter
                id="filter0_b_1041_9473"
                width="106"
                height="106"
                x="-46"
                y="157"
                colorInterpolationFilters="sRGB"
                filterUnits="userSpaceOnUse"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feGaussianBlur
                  in="BackgroundImageFix"
                  stdDeviation="23"
                ></feGaussianBlur>
                <feComposite
                  in2="SourceAlpha"
                  operator="in"
                  result="effect1_backgroundBlur_1041_9473"
                ></feComposite>
                <feBlend
                  in="SourceGraphic"
                  in2="effect1_backgroundBlur_1041_9473"
                  result="shape"
                ></feBlend>
              </filter>
            </defs>
          </>
        )}
      </svg>
    );
  }
);
