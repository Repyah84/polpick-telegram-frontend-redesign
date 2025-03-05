import { Fragment } from "react/jsx-runtime";
import { PolpickPurchaseItem } from "../../../../types/store/purchase-item";
import { getShortNumberExpiation } from "../../../../utils/get-short-number-expiation";
import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./StoreCardTitle.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLHeadingElement>,
  HTMLHeadingElement
> & {
  readonly items: PolpickPurchaseItem[];
};

export const StoreCardTitle = ({ items, className, ...props }: Props) => {
  return (
    <h3 className={mergeClassNames(style.storeCardTitle, className)} {...props}>
      {items.map((item, index) => (
        <Fragment key={index}>
          <span className={style.titlePart}>
            {getShortNumberExpiation(item.value)} {item.type}
          </span>

          {index !== items.length - 1 && (
            <span className={style.plus}> + </span>
          )}
        </Fragment>
      ))}
    </h3>
  );
};
