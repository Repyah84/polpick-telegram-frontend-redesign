import { ReactNode } from "react";

import style from "./ImageWrapper.module.scss";

interface Props {
  readonly children: ReactNode;
  readonly width: number;
  readonly height: number;
  readonly top: number;
  readonly left: number;
  readonly right: number;
  readonly bottom: number;
}

export const ImageWrapper = ({
  children,
  bottom,
  height,
  left,
  right,
  top,
  width,
}: Props) => {
  return (
    <div
      style={{
        minWidth: `${width}px`,
        maxWidth: `${width}px`,
        minHeight: `${height}px`,
        maxHeight: `${height}px`,
      }}
      className={style.imageWrapper}
    >
      <div
        style={{
          left: `${left}px`,
          top: `${top}px`,
          right: `${right}px`,
          bottom: `${bottom}px`,
        }}
        className={style.imageContent}
      >
        {children}
      </div>
    </div>
  );
};
