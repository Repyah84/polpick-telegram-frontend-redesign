import { ReactNode } from "react";
import { useMount } from "../../../../hooks/mount";

import style from "./OrionContainer.module.scss";

interface Props {
  readonly isOrion: boolean;
  readonly orion: ReactNode;
}

export const OrionContainer = ({ isOrion, orion }: Props) => {
  const { state, animationEnd } = useMount(isOrion);

  return (
    state && (
      <div
        onAnimationEnd={animationEnd}
        is-orion={isOrion.toString()}
        className={style.orionContainer}
      >
        {orion}
      </div>
    )
  );
};
