import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { useNavigate } from "react-router-dom";

import style from "./PopupNotEnoughEnergyAction.module.scss";
import { usePopup } from "../../../../hooks/popup";
import { PolPickPages } from "../../../../types/pages.enum";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const PopupNotEnoughEnergyAction = ({ className, ...props }: Props) => {
  const navigate = useNavigate();

  const { close } = usePopup();

  const onBtnPrimaryClick = () => {
    navigate(PolPickPages.EARN);

    close();
  };

  const onBtnSecondary = () => {
    navigate(PolPickPages.STORE);

    close();
  };

  return (
    <div
      className={mergeClassNames(style.popupNotEnoughEnergyAction, className)}
      {...props}
    >
      <button onClick={onBtnPrimaryClick} className={style.buttonPrimary}>
        <span className={style.buttonPrimaryTitle}>Complete Quests</span>

        <svg
          viewBox="0 0 178 61"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_i_5344_133779)">
            <path
              d="M164.706 4.164H8.193c-2.585 0-4.68 1.99-4.68 4.445v44.444c0 2.455 2.095 4.444 4.68 4.444H128.82c2.551 0 4.993-.989 6.758-2.738L171 17.83c5.704-5.652 1.95-13.667-6.294-13.667z"
              fill="url(#paint0_linear_5344_133779)"
            />
            <path
              d="M164.706 4.164H8.193c-2.585 0-4.68 1.99-4.68 4.445v44.444c0 2.455 2.095 4.444 4.68 4.444H128.82c2.551 0 4.993-.989 6.758-2.738L171 17.83c5.704-5.652 1.95-13.667-6.294-13.667z"
              fill="url(#paint1_linear_5344_133779)"
              fillOpacity={0.6}
            />
          </g>
          <path
            d="M170.648 17.475h0l-.009.01-35.412 36.919-.004.004c-1.669 1.651-3.981 2.59-6.402 2.59H8.193c-2.334 0-4.18-1.79-4.18-3.945V8.609c0-2.155 1.846-3.945 4.18-3.945h156.513c3.956 0 6.761 1.915 7.924 4.424 1.158 2.5.737 5.694-1.982 8.387z"
            stroke="url(#paint2_radial_5344_133779)"
          />
          <path
            d="M7.021 1.33h158.754c9.726 0 14.76 10.867 8.366 17.669l-35.516 37.778c-2.123 2.257-5.165 3.554-8.365 3.554H7.021C3.395 60.33.5 57.546.5 54.164V7.497c0-3.381 2.895-6.166 6.521-6.166z"
            stroke="url(#paint3_radial_5344_133779)"
          />
          <defs>
            <filter
              id="filter0_i_5344_133779"
              x={3.51221}
              y={-3.83592}
              width={170.224}
              height={61.3333}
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
              <feBlend in2="shape" result="effect1_innerShadow_5344_133779" />
            </filter>
            <linearGradient
              id="paint0_linear_5344_133779"
              x1={28.5}
              y1={-101}
              x2={55}
              y2={51}
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#298DFF" />
              <stop offset={1} stopColor="#1C0699" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_5344_133779"
              x1={-128.774}
              y1={30.8307}
              x2={186.643}
              y2={30.8307}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset={0.145} stopColor="#260040" />
              <stop offset={0.36} stopOpacity={0} />
              <stop offset={0.555} stopOpacity={0} />
              <stop offset={1} stopColor="#260040" />
            </linearGradient>
            <radialGradient
              id="paint2_radial_5344_133779"
              cx={0}
              cy={0}
              r={1}
              gradientUnits="userSpaceOnUse"
              gradientTransform="matrix(65.50003 1.5 -7.65816 334.40832 66.5 47.33)"
            >
              <stop offset={0.405} stopColor="#0004FE" />
              <stop offset={0.89} stopColor="#410087" />
            </radialGradient>
            <radialGradient
              id="paint3_radial_5344_133779"
              cx={0}
              cy={0}
              r={1}
              gradientUnits="userSpaceOnUse"
              gradientTransform="rotate(-11.226 170.17 -120.116) scale(182.348 999.449)"
            >
              <stop offset={0.34} stopColor="#410087" />
              <stop offset={1} stopColor="#54E0FF" />
            </radialGradient>
          </defs>
        </svg>
      </button>

      <button onClick={onBtnSecondary} className={style.buttonSecondary}>
        <span className={style.buttonSecondaryTitle}>BUy Energy</span>

        <svg
          viewBox="0 0 178 61"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_i_5344_133784)">
            <path
              d="M13.294 57.497h156.513c2.585 0 4.681-1.99 4.681-4.444V8.609c0-2.455-2.096-4.445-4.681-4.445H49.179c-2.551 0-4.993.99-6.758 2.739L8 42.33c-5.704 5.652-2.95 15.166 5.294 15.166z"
              fill="url(#paint0_linear_5344_133784)"
            />
            <path
              d="M13.294 57.497h156.513c2.585 0 4.681-1.99 4.681-4.444V8.609c0-2.455-2.096-4.445-4.681-4.445H49.179c-2.551 0-4.993.99-6.758 2.739L8 42.33c-5.704 5.652-2.95 15.166 5.294 15.166z"
              fill="url(#paint1_linear_5344_133784)"
              fillOpacity={0.6}
            />
          </g>
          <path
            d="M8.352 42.686l.007-.007L42.773 7.258l.003-.003c1.669-1.652 3.981-2.59 6.403-2.59h120.628c2.334 0 4.181 1.79 4.181 3.944v44.444c0 2.154-1.847 3.944-4.181 3.944H13.294c-3.899 0-6.461-2.233-7.402-5.118-.947-2.903-.26-6.498 2.46-9.193z"
            stroke="url(#paint2_radial_5344_133784)"
          />
          <path
            d="M170.979 60.33H12.224C2.5 60.33-2.534 49.466 3.86 42.664L39.375 4.885c2.123-2.258 5.165-3.554 8.365-3.554H170.98c3.626 0 6.521 2.785 6.521 6.166v46.667c0 3.382-2.895 6.167-6.521 6.167z"
            stroke="url(#paint3_radial_5344_133784)"
          />
          <defs>
            <filter
              id="filter0_i_5344_133784"
              x={4.98962}
              y={-3.83592}
              width={169.498}
              height={61.3333}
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
              <feColorMatrix values="0 0 0 0 0.520833 0 0 0 0 0.15625 0 0 0 0 0 0 0 0 0.8 0" />
              <feBlend in2="shape" result="effect1_innerShadow_5344_133784" />
            </filter>
            <linearGradient
              id="paint0_linear_5344_133784"
              x1={-40.5}
              y1={77}
              x2={242.5}
              y2={-68}
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#D4482F" />
              <stop offset={0.64} stopColor="#FF9304" />
              <stop offset={0.995} stopColor="#D9FF04" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_5344_133784"
              x1={306.774}
              y1={30.8307}
              x2={-8.64316}
              y2={30.8307}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset={0.145} stopColor="#260040" />
              <stop offset={0.36} stopOpacity={0} />
              <stop offset={0.555} stopOpacity={0} />
              <stop offset={1} stopColor="#260040" />
            </linearGradient>
            <radialGradient
              id="paint2_radial_5344_133784"
              cx={0}
              cy={0}
              r={1}
              gradientUnits="userSpaceOnUse"
              gradientTransform="rotate(-178.688 55.832 6.527) scale(65.5172 334.496)"
            >
              <stop offset={0.405} stopColor="#FFE016" />
              <stop offset={0.89} stopColor="#E38213" />
            </radialGradient>
            <radialGradient
              id="paint3_radial_5344_133784"
              cx={0}
              cy={0}
              r={1}
              gradientUnits="userSpaceOnUse"
              gradientTransform="matrix(-178.85912 35.49941 -194.5722 -980.32646 151.359 30.83)"
            >
              <stop offset={0.34} stopColor="#410087" />
              <stop offset={1} stopColor="#FF9054" />
            </radialGradient>
          </defs>
        </svg>
      </button>
    </div>
  );
};
