import { BoxComponent } from "../../../../components/box/Box";

import style from "./StoreCardBadge.module.scss";

type Props = {
  readonly value: number;
};

export const StoreCardBadge = ({ value }: Props) => {
  return (
    <BoxComponent
      boxColor="greyDark"
      className={style.box}
      boxContent={
        <div className={style.storeCardBadge}>
          <span className={style.value}>{value}%</span>
          <span className={style.title}>Boost</span>
        </div>
      }
    />
  );
};
