import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";

import style from "./Card.module.scss";

interface Props
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  readonly image: ReactNode;
  readonly cardContent: ReactNode;
  readonly action: ReactNode;
}

export const CardComponent = ({
  action,
  cardContent,
  image,
  className,
  ...props
}: Props) => {
  return (
    <div className={mergeClassNames(style.card, className)} {...props}>
      {image}

      <div className={style.content}>{cardContent}</div>

      <div className={style.action}>{action}</div>
    </div>
  );
};
