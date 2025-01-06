import { useMount } from "../../../../../../hooks/mount";
import style from "./Tablet.module.scss";

interface Props {
  readonly x: number;
  readonly y: number;
  readonly value: string;
  readonly gameIsRun: boolean;
}

export const TabletComponent = ({ x, y, value, gameIsRun }: Props) => {
  const { state, animationEnd } = useMount(gameIsRun);

  return (
    <div
      style={{
        transform: `translate(${x}px, ${y}px)`,
      }}
      className={style.tabletContainer}
    >
      {state && (
        <div
          is-show={gameIsRun.toString()}
          onAnimationEnd={animationEnd}
          className={style.tablet}
        >
          {value}%
        </div>
      )}
    </div>
  );
};
