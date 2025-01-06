import type { CSSProperties, ReactNode } from "react";
import { useMount } from "../../hooks/mount";

import style from "./Popup.module.scss";

export interface PopupAnimations {
  readonly in: string;
  readonly out: string;
}

interface Props {
  readonly children: ReactNode;
  readonly hasPopup: boolean;
  readonly animate?: PopupAnimations;
  readonly itemPosition?: "center" | "start" | "end";
  readonly hasOverlay?: boolean;
  readonly onCloseClick?: () => void;
}

const DEFAULT_ANIMATION: PopupAnimations = {
  in: "--polpick-animation-slide-in",
  out: "--polpick-animation-slide-out",
};

export const PopupComponent = ({
  children,
  hasPopup,
  hasOverlay = true,
  itemPosition = "center",
  animate = DEFAULT_ANIMATION,
  onCloseClick,
}: Props) => {
  const { state, animationEnd } = useMount(hasPopup);

  const onCloseOverlayClick = () => {
    if (!hasOverlay || !onCloseClick) {
      return;
    }

    onCloseClick();
  };

  return (
    state && (
      <div
        style={
          {
            "--polpick-popup-x-item-position": `${itemPosition}`,
            "--polpick-popup-animation-slide-in": `var(${animate.in})`,
            "--polpick-popup-animation-slide-out": `var(${animate.out})`,
          } as CSSProperties
        }
        className={style.popup}
      >
        <div
          has-overlay={hasOverlay.toString()}
          is-overlay={hasPopup.toString()}
          onAnimationEnd={animationEnd}
          onClick={onCloseOverlayClick}
          className={style.overlay}
        />

        <div is-layout={hasPopup.toString()} className={style.layout}>
          {children}
        </div>
      </div>
    )
  );
};
