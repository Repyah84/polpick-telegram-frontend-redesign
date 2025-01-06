import { ReactNode } from "react";
import style from "./ButtonGame.module.scss";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  readonly children: ReactNode;
}

export const ButtonGame = ({ children, ...props }: Props) => {
  return (
    <button {...props} className={style.buttonGame}>
      {children}
    </button>
  );
};
