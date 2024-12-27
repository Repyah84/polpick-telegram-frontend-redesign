import { SVGProps } from "react";

export const NavBarLayOut = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      viewBox="0 0 375 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M293.414 59.456H369a5.75 5.75 0 005.75-5.75V6A5.75 5.75 0 00369 .25h-59.015a5.751 5.751 0 00-4.066 1.684l-.176-.177.176.177-1.485 1.485a6.25 6.25 0 01-4.419 1.831h-4.195a6.253 6.253 0 01-4.205-1.625l-2.067-1.88A5.748 5.748 0 00285.68.25h-25.488c-3.418 0-6.181 2.992-6.489 6.446-.42 4.711-1.783 11.097-5.766 16.31-3.994 5.226-10.6 9.244-21.437 9.244H146.5c-10.371 0-16.545-3.933-20.166-9.081-3.61-5.133-4.661-11.443-4.864-16.171-.154-3.572-2.956-6.748-6.48-6.748H90.152a5.75 5.75 0 00-3.654 1.31l-2.752 2.266a6.25 6.25 0 01-3.972 1.424H75.82a6.25 6.25 0 01-4.205-1.625l-2.067-1.88A5.75 5.75 0 0065.68.25H6A5.75 5.75 0 00.25 6v47.706A5.75 5.75 0 006 59.456H81.587l3.338.188h205.143l3.346-.188z"
        fill="url(#paint0_linear_5251_63279)"
        stroke="url(#paint1_radial_5251_63279)"
        strokeWidth={0.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient
          id="paint0_linear_5251_63279"
          x1={187}
          y1={-21.5}
          x2={187}
          y2={48}
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#140084" />
          <stop offset={0.745} stopColor="#190231" />
          <stop offset={0.905} stopColor="#121214" />
        </linearGradient>
        <radialGradient
          id="paint1_radial_5251_63279"
          cx={0}
          cy={0}
          r={1}
          gradientUnits="userSpaceOnUse"
          gradientTransform="matrix(131.01 0 0 945.832 187.49 19.75)"
        >
          <stop stopColor="#FFE57D" />
          <stop offset={0.255} stopColor="#4900F3" />
          <stop offset={0.635} stopColor="#3C0086" stopOpacity={0.6} />
          <stop offset={0.993485} stopColor="#204FC5" stopOpacity={0} />
        </radialGradient>
      </defs>
    </svg>
  );
};
