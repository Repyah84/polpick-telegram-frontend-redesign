import { CSSProperties } from "react";
import { useMount } from "../../../../../../hooks/mount";

import style from "./BidLabel.module.scss";

interface Props {
  readonly value: number;
  readonly x: number;
  readonly y: number;
  readonly gameIsRun: boolean;
  readonly dividerRight: number;
}

export const BidLabelComponent = ({
  value,
  x,
  y,
  gameIsRun,
  dividerRight,
}: Props) => {
  const { state, animationEnd } = useMount(gameIsRun);

  return (
    state && (
      <div
        is-show={gameIsRun.toString()}
        style={{
          transform: `translate(${x}px, ${y}px)`,
        }}
        onAnimationEnd={animationEnd}
        className={style.bidLabel}
      >
        <div className={style.divider} />

        <div className={style.label}>
          {value.toFixed(2)}

          <div
            style={
              {
                "--polpick-bid-label-offsetX": `${dividerRight}px`,
              } as CSSProperties
            }
            className={style.dividerLong}
          />
        </div>
      </div>
    )
  );
};
