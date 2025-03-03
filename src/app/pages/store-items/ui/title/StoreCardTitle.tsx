import { Fragment } from "react/jsx-runtime";
import { PolpickPurchaseItem } from "../../../../types/store/purchase-item";

import style from "./StoreCardTitle.module.scss";

type Props = {
  readonly items: PolpickPurchaseItem[];
};

export const StoreCardTitle = ({ items }: Props) => {
  return (
    <h3 className={style.storeCardTitle}>
      {items.map((item, index) => (
        <Fragment key={index}>
          <span className={style.titlePart}>
            {item.value} {item.type}
          </span>

          {index !== items.length - 1 && (
            <span className={style.plus}> + </span>
          )}
        </Fragment>
      ))}
    </h3>
  );
};
