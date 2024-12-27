import style from "./StartPoint.module.scss";

export const StartPointComponent = () => {
  return (
    <div className={style.startPoint}>
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 217">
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
      </svg>
    </div>
  );
};
