import {
  ButtonHTMLAttributes,
  DetailedHTMLProps,
  ReactNode,
  useId,
} from "react";
import { mergeClassNames } from "../../libs/spinner/utils";

import style from "./ButtonBig.module.scss";

type Props = DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> & {
  readonly buttonColor: "primary" | "secondary" | "accept";
  readonly buttonContent: ReactNode;
};

export const ButtonBigComponent = ({
  buttonColor,
  buttonContent,
  className,
  ...props
}: Props) => {
  const id = useId();

  const isPrimary = buttonColor === "primary";
  const isAccept = buttonColor === "accept";

  return (
    <button
      {...props}
      className={mergeClassNames(style.buttonBigComponent, className)}
    >
      <div className={style.buttonContainer}>
        <div className={style.buttonContent}>{buttonContent}</div>

        <svg
          className={style.svgButton}
          viewBox="0 0 343 63"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter={`url(#filter0_i_5128_123205_${id})`}>
            <path
              d="M292.407 59.557H50.447c-3.96 0-7.607-1.768-9.504-4.604L18.967 16.87c-3.93-5.883 1.289-13.058 9.505-13.058h285.903c8.211 0 13.435 7.172 9.504 13.054L301.908 54.95c-1.897 2.84-5.541 4.604-9.505 4.604l.004.004z"
              fill={`url(#paint0_linear_5128_123205_${id})`}
            />
            <path
              d="M292.407 59.557H50.447c-3.96 0-7.607-1.768-9.504-4.604L18.967 16.87c-3.93-5.883 1.289-13.058 9.505-13.058h285.903c8.211 0 13.435 7.172 9.504 13.054L301.908 54.95c-1.897 2.84-5.541 4.604-9.505 4.604l.004.004z"
              fill={`url(#paint1_linear_5128_123205_${id})`}
              fillOpacity={0.6}
            />
          </g>

          <g
            className={style.active}
            filter={`url(#filter0_i_5128_123205_${id})`}
          >
            <path
              d="M292.407 59.557H50.447c-3.96 0-7.607-1.768-9.504-4.604L18.967 16.87c-3.93-5.883 1.289-13.058 9.505-13.058h285.903c8.211 0 13.435 7.172 9.504 13.054L301.908 54.95c-1.897 2.84-5.541 4.604-9.505 4.604l.004.004z"
              fill={`url(#paint0_a_linear_5128_123205_${id})`}
            />
            <path
              d="M292.407 59.557H50.447c-3.96 0-7.607-1.768-9.504-4.604L18.967 16.87c-3.93-5.883 1.289-13.058 9.505-13.058h285.903c8.211 0 13.435 7.172 9.504 13.054L301.908 54.95c-1.897 2.84-5.541 4.604-9.505 4.604l.004.004z"
              fill={`url(#paint1_linear_5128_123205_${id})`}
              fillOpacity={0.6}
            />
          </g>

          <path
            d="M291.003 59.053l.004.004H50.447c-3.817 0-7.289-1.703-9.08-4.369L19.4 16.62l-.008-.014-.01-.014c-1.838-2.751-1.542-5.787.187-8.162 1.737-2.388 4.939-4.117 8.903-4.117h285.903c3.962 0 7.163 1.728 8.901 4.115 1.729 2.374 2.026 5.41.188 8.16l-.01.014-.008.015-21.963 38.068c-1.79 2.669-5.258 4.368-9.08 4.368h-1.4z"
            stroke={`url(#paint2_radial_5128_123205_${id})`}
          />
          <path
            d="M15.953 18.016l-.005-.008-.005-.008c-2.358-3.799-2.163-8.035.56-11.655h0C19.17 2.797 23.749.5 28.146.5h286.125c3.79 0 8.957 1.65 11.963 5.282h0c.912 1.1 1.763 2.572 2.067 4.422.303 1.841.07 4.096-1.247 6.781l-23.276 40.667-.004.006c-1.029 1.686-2.77 2.998-4.767 3.89-1.996.893-4.207 1.348-6.117 1.348H49.536c-1.91 0-4.12-.454-6.117-1.345-1.997-.89-3.737-2.2-4.763-3.88L15.953 18.016zm1.004-11.643h0c-2.692 3.58-2.896 7.833-.547 11.622l22.707 39.657h0l.007.011c.895 1.47 2.473 2.725 4.315 3.61 1.847.886 4.002 1.423 6.097 1.423h243.35c2.095 0 4.25-.536 6.098-1.424 1.843-.886 3.423-2.144 4.323-3.622l.007-.012 23.269-40.65.008-.014.007-.014c1.275-2.596 1.537-4.836 1.237-6.715-.3-1.873-1.152-3.348-2.046-4.43h0C322.862 2.282 317.772.7 314.271.7H27.646v.014c-4.061.167-8.201 2.35-10.69 5.66z"
            fill={`url(#paint3_radial_5128_123205_${id})`}
            stroke={`url(#paint4_radial_5128_123205_${id})`}
          />
          <g filter={`url(#filter1_i_5128_123205_${id})`}>
            <path
              d="M315.003 51.025c-.733 1.333.231 2.963 1.752 2.963h7.667a2 2 0 001.753-1.036l15.195-27.634c.733-1.333-.231-2.964-1.752-2.964h-7.667a2 2 0 00-1.753 1.036l-15.195 27.635z"
              fill={`url(#paint5_linear_5128_123205_${id})`}
            />
            <path
              d="M315.003 51.025c-.733 1.333.231 2.963 1.752 2.963h7.667a2 2 0 001.753-1.036l15.195-27.634c.733-1.333-.231-2.964-1.752-2.964h-7.667a2 2 0 00-1.753 1.036l-15.195 27.635z"
              fill={`url(#paint6_linear_5128_123205_${id})`}
              fillOpacity={0.6}
            />
          </g>
          <path
            d="M316.755 53.488a1.5 1.5 0 01-1.314-2.222l15.195-27.635-.43-.237.43.237c.264-.48.768-.777 1.315-.777h7.667a1.5 1.5 0 011.314 2.223L325.737 52.71c-.264.48-.768.777-1.315.777h-7.667z"
            stroke={`url(#paint7_radial_5128_123205_${id})`}
          />
          <g filter={`url(#filter2_i_5128_123205_${id})`}>
            <path
              d="M27.997 51.025c.733 1.333-.231 2.963-1.752 2.963h-7.667a2 2 0 01-1.753-1.036L1.63 25.318c-.733-1.333.231-2.964 1.752-2.964h7.667a2 2 0 011.753 1.036l15.195 27.635z"
              fill={`url(#paint8_linear_5128_123205_${id})`}
            />
            <path
              d="M27.997 51.025c.733 1.333-.231 2.963-1.752 2.963h-7.667a2 2 0 01-1.753-1.036L1.63 25.318c-.733-1.333.231-2.964 1.752-2.964h7.667a2 2 0 011.753 1.036l15.195 27.635z"
              fill={`url(#paint9_linear_5128_123205_${id})`}
              fillOpacity={0.6}
            />
          </g>
          <path
            d="M26.245 53.488a1.5 1.5 0 001.314-2.222L12.364 23.63l.43-.237-.43.237a1.5 1.5 0 00-1.315-.777H3.382a1.5 1.5 0 00-1.314 2.223L17.263 52.71a1.5 1.5 0 001.315.777h7.667z"
            stroke={`url(#paint10_radial_5128_123205_${id})`}
          />
          <defs>
            <filter
              id={`filter0_i_5128_123205_${id}`}
              x={17.6321}
              y={-4.1875}
              width={307.582}
              height={63.7441}
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity={0} result="BackgroundImageFix" />
              <feBlend
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feColorMatrix
                in="SourceAlpha"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy={-8} />
              <feGaussianBlur stdDeviation={12.4} />
              <feComposite
                in2="hardAlpha"
                operator="arithmetic"
                k2={-1}
                k3={1}
              />
              <feColorMatrix values="0 0 0 0 0.08375 0 0 0 0 0 0 0 0 0 0.279167 0 0 0 0.8 0" />
              <feBlend
                in2="shape"
                result={
                  isAccept
                    ? "effect1_innerShadow_7729_5330"
                    : "effect1_innerShadow_5128_123205"
                }
              />
            </filter>

            <filter
              id={`filter1_i_5128_123205_${id}`}
              x={314.752}
              y={14.354}
              width={26.8682}
              height={39.6343}
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity={0} result="BackgroundImageFix" />
              <feBlend
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feColorMatrix
                in="SourceAlpha"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy={-8} />
              <feGaussianBlur stdDeviation={12.4} />
              <feComposite
                in2="hardAlpha"
                operator="arithmetic"
                k2={-1}
                k3={1}
              />
              <feColorMatrix values="0 0 0 0 0.08375 0 0 0 0 0 0 0 0 0 0.279167 0 0 0 0.8 0" />
              <feBlend
                in2="shape"
                result={
                  isAccept
                    ? "effect1_innerShadow_7729_5330"
                    : "effect1_innerShadow_5128_123205"
                }
              />
            </filter>

            <filter
              id={`filter2_i_5128_123205_${id}`}
              x={1.37939}
              y={14.354}
              width={26.8682}
              height={39.6343}
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity={0} result="BackgroundImageFix" />
              <feBlend
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feColorMatrix
                in="SourceAlpha"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy={-8} />
              <feGaussianBlur stdDeviation={12.4} />
              <feComposite
                in2="hardAlpha"
                operator="arithmetic"
                k2={-1}
                k3={1}
              />
              <feColorMatrix values="0 0 0 0 0.08375 0 0 0 0 0 0 0 0 0 0.279167 0 0 0 0.8 0" />
              <feBlend
                in2="shape"
                result={
                  isAccept
                    ? "effect1_innerShadow_7729_5330"
                    : "effect1_innerShadow_5128_123205"
                }
              />
            </filter>

            <filter
              id="filter3_d_5128_123205"
              x={182.938}
              y={18.5942}
              width={29}
              height={29}
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity={0} result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy={4} />
              <feGaussianBlur stdDeviation={2} />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0" />
              <feBlend
                in2="BackgroundImageFix"
                result="effect1_dropShadow_5128_123205"
              />
              <feBlend
                in="SourceGraphic"
                in2="effect1_dropShadow_5128_123205"
                result="shape"
              />
            </filter>

            <linearGradient
              id={`paint0_linear_5128_123205_${id}`}
              x1={171.425}
              y1={-18.8093}
              x2={171.425}
              y2={133.762}
              gradientUnits="userSpaceOnUse"
            >
              <stop
                stopColor={
                  isPrimary ? "#298DFF" : isAccept ? "#FFF829" : "#29FFED"
                }
              />
              <stop
                offset={1}
                stopColor={
                  isPrimary ? "#1C0699" : isAccept ? "#DE5500" : "#034C54"
                }
              />
            </linearGradient>

            <linearGradient
              id={`paint0_a_linear_5128_123205_${id}`}
              x1={171.425}
              y1={-18.8093}
              x2={171.425}
              y2={133.762}
              gradientUnits="userSpaceOnUse"
            >
              <stop
                stopColor={
                  isPrimary ? "#298DFF" : isAccept ? "#FFF829" : "#29FFED"
                }
              />
              <stop
                offset={0.31}
                stopColor={
                  isPrimary ? "#1C0699" : isAccept ? "#DE5500" : "#034C54"
                }
              />
            </linearGradient>

            <linearGradient
              id={`paint1_linear_5128_123205_${id}`}
              x1={17.6321}
              y1={31.6846}
              x2={325.214}
              y2={31.6846}
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset={0.145}
                stopColor={isAccept ? "#FF8F00" : "#260040"}
              />
              <stop
                offset={0.36}
                stopColor={isAccept ? "#EF0" : ""}
                stopOpacity={0}
              />
              <stop
                offset={0.555}
                stopColor={isAccept ? "#FC0" : ""}
                stopOpacity={0}
              />
              <stop offset={1} stopColor={isAccept ? "#FF8F00" : "#260040"} />
            </linearGradient>

            <radialGradient
              id={`paint2_radial_5128_123205_${id}`}
              cx={0}
              cy={0}
              r={1}
              gradientUnits="userSpaceOnUse"
              gradientTransform="matrix(87.37665 .08934 -.4889 478.14075 171.423 31.685)"
            >
              <stop offset={0.405} stopColor={isAccept ? "#F80" : "#54E0FF"} />
              <stop
                offset={0.89}
                stopColor={
                  isPrimary ? "#410087" : isAccept ? "#D42F2F" : "#005387"
                }
              />
            </radialGradient>

            <radialGradient
              id={`paint3_radial_5128_123205_${id}`}
              cx={0}
              cy={0}
              r={1}
              gradientUnits="userSpaceOnUse"
              gradientTransform={
                isAccept
                  ? "matrix(87.37665 .08934 -.4889 478.14075 171.423 31.685)"
                  : "matrix(50.7683 .01718 -.0522 154.197 171.363 31.698)"
              }
            >
              <stop
                offset={0.643786}
                stopColor={isAccept ? "#FFD667" : "#0FF"}
              />
              <stop offset={1} stopColor={isAccept ? "#BA2B00" : "#004ABA"} />
            </radialGradient>

            <radialGradient
              id={`paint4_radial_5128_123205_${id}`}
              cx={0}
              cy={0}
              r={1}
              gradientUnits="userSpaceOnUse"
              gradientTransform={
                isAccept
                  ? "matrix(50.7683 .01718 -.0522 154.197 171.363 31.698)"
                  : "matrix(-90.29877 .07565 -.37291 -445.13084 171.363 31.698)"
              }
            >
              <stop stopColor={isAccept ? "#FFD23E" : "#54E0FF"} />
              <stop
                offset={0.89}
                stopColor={
                  isPrimary ? "#410087" : isAccept ? "#FF6A00" : "#004687"
                }
              />
            </radialGradient>

            <linearGradient
              id={`paint5_linear_5128_123205_${id}`}
              x1={328.187}
              y1={9.51635}
              x2={328.187}
              y2={96.0992}
              gradientUnits="userSpaceOnUse"
            >
              <stop
                stopColor={
                  isPrimary ? "#298DFF" : isAccept ? "#FFF829" : "#29FFED"
                }
              />
              <stop
                offset={1}
                stopColor={
                  isPrimary ? "#1C0699" : isAccept ? "#FF8438" : "#034C54"
                }
              />
            </linearGradient>

            <linearGradient
              id={`paint6_linear_5128_123205_${id}`}
              x1={313.373}
              y1={38.1711}
              x2={343}
              y2={38.1711}
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset={0.145}
                stopColor={isAccept ? "#FF8F00" : "#260040"}
              />
              <stop
                offset={0.36}
                stopColor={isAccept ? "#EF0" : ""}
                stopOpacity={0}
              />
              <stop
                offset={0.555}
                stopColor={isAccept ? "#FC0" : ""}
                stopOpacity={0}
              />
              <stop offset={1} stopColor={isAccept ? "#FF8F00" : "#260040"} />
            </linearGradient>

            <radialGradient
              id={`paint7_radial_5128_123205_${id}`}
              cx={0}
              cy={0}
              r={1}
              gradientUnits="userSpaceOnUse"
              gradientTransform={
                isAccept
                  ? "rotate(.345 -6172.204 54497.22) scale(8.41643 271.336)"
                  : "matrix(3.31354 .82889 -26.72226 106.8244 328.186 38.171)"
              }
            >
              <stop offset={0.405} stopColor={isAccept ? "#F80" : "#54E0FF"} />
              <stop
                offset={0.89}
                stopColor={
                  isPrimary ? "#410087" : isAccept ? "#D42F2F" : "#006A87"
                }
              />
            </radialGradient>

            <linearGradient
              id={`paint8_linear_5128_123205_${id}`}
              x1={14.8133}
              y1={9.51635}
              x2={14.8133}
              y2={96.0992}
              gradientUnits="userSpaceOnUse"
            >
              <stop
                stopColor={
                  isPrimary ? "#298DFF" : isAccept ? "#FFF829" : "#29FFED"
                }
              />
              <stop
                offset={1}
                stopColor={
                  isPrimary ? "#1C0699" : isAccept ? "#FF8438" : "#034C54"
                }
              />
            </linearGradient>

            <linearGradient
              id={`paint9_linear_5128_123205_${id}`}
              x1={29.627}
              y1={38.1711}
              x2={0.00012207}
              y2={38.1711}
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset={0.145}
                stopColor={isAccept ? "#FF8F00" : "#260040"}
              />
              <stop
                offset={0.36}
                stopColor={isAccept ? "#EF0" : ""}
                stopOpacity={0}
              />
              <stop
                offset={0.555}
                stopColor={isAccept ? "#FC0" : ""}
                stopOpacity={0}
              />
              <stop offset={1} stopColor={isAccept ? "#FF8F00" : "#260040"} />
            </linearGradient>

            <radialGradient
              id={`paint10_radial_5128_123205_${id}`}
              cx={0}
              cy={0}
              r={1}
              gradientUnits="userSpaceOnUse"
              gradientTransform={
                isAccept
                  ? "rotate(179.655 7.35 19.108) scale(8.41643 271.336)"
                  : "rotate(165.956 5.056 19.998) scale(3.41564 110.116)"
              }
            >
              <stop offset={0.405} stopColor={isAccept ? "#F80" : "#54E0FF"} />
              <stop
                offset={0.89}
                stopColor={
                  isPrimary ? "#410087" : isAccept ? "#D42F2F" : "#006A87"
                }
              />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </button>
  );
};
