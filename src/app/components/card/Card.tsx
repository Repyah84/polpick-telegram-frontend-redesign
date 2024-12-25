import { ReactNode } from "react";
import style from "./Card.module.scss";

interface Props {
  readonly image: ReactNode;
  readonly content: ReactNode;
  readonly action: ReactNode;
}

export const CardComponent = ({ action, content, image }: Props) => {
  return (
    <div className={style.card}>
      {image}

      <div className={style.content}>{content}</div>

      <div className={style.action}>{action}</div>
    </div>
  );
};
