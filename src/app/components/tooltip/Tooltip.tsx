import { useState, useEffect, ReactNode, CSSProperties } from "react";
import { useMount } from "../../hooks/mount";

import styles from "./Tooltip.module.scss";

interface Props {
  children: ReactNode;
  tooltip: ReactNode;
  style?: CSSProperties;
  position?: "top" | "bottom" | "left" | "right";
}

export const TooltipComponent = ({
  children,
  tooltip,
  style,
  position = "bottom",
}: Props) => {
  const [isVisible, setIsVisible] = useState(false);

  const { state, animationEnd } = useMount(isVisible);

  const handleClickOutside = () => {
    setIsVisible(false);
  };

  useEffect(() => {
    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const toggleTooltip = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.stopPropagation();

    setIsVisible((value) => !value);
  };

  return (
    <div className={styles.tooltipContainer} onClick={toggleTooltip}>
      {children}

      {state && (
        <div
          style={style}
          is-visible={isVisible.toString()}
          has-position={position}
          className={styles.tooltipContent}
          onAnimationEnd={animationEnd}
        >
          {tooltip}
        </div>
      )}
    </div>
  );
};
