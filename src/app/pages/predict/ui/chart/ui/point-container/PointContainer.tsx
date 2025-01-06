import { ReactNode } from "react";
import style from "./PointContainer.module.scss";
import { useMount } from "../../../../../../hooks/mount";

interface Props {
  readonly x: number;
  readonly y?: number;
  readonly top: number;
  readonly left: number;
  readonly isShow: boolean;
  readonly children: ReactNode;
}

export const PointContainerComponent = ({
  isShow,
  left,
  top,
  x,
  y,
  children,
}: Props) => {
  const { state, animationEnd } = useMount(isShow);

  return (
    state && (
      <div
        style={{
          marginTop: `${top}px`,
          marginLeft: `${left}px`,
        }}
        className={style.pointContainer}
        onAnimationEnd={animationEnd}
        is-show={isShow.toString()}
      >
        <div
          style={{
            transform: `translate(${x}px, ${y}px)`,
          }}
          className={style.content}
        >
          {children}
        </div>
      </div>
    )
  );
};
