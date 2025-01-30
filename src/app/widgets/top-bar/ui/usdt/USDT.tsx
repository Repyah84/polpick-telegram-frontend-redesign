import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { BoxComponent } from "../../../../components/box/Box";

import image from "../../../../../assets/img/webp/USDT.webp";

import style from "./USDT.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly value: number;
};
export const USDT = ({ value, className, ...props }: Props) => {
  return (
    <div className={mergeClassNames(style.usdt, className)} {...props}>
      <BoxComponent
        boxColor="greenWhite"
        boxContent={
          <div className={style.usdtContent}>
            <div className={style.imageContainer}>
              <img className={style.image} src={image} />
            </div>

            <span className={style.value}>{value}</span>
          </div>
        }
      />
    </div>
  );
};
