import { PolpickStorePurchase } from "../../../../types/store/purchase";
import { StoreCardBadge } from "../badge/StoreCardBadge";
import { BoxComponent } from "../../../../components/box/Box";
import { StoreCardTitle } from "../title/StoreCardTitle";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";

import style from "./Card.module.scss";

type Props = {
  readonly purchase: PolpickStorePurchase;
  readonly buy: (cardId: string) => void;
};

export const StoreCard = ({
  purchase: { purchaseItems, discount, imageUrl, price, type, currency, id },
  buy,
}: Props) => {
  const onBuyClick = () => {
    buy(id);
  };

  return (
    <BoxComponent
      className={style.box}
      boxColor="blueLight"
      boxContent={
        <div has-type={type} className={style.storeCard}>
          <StoreCardTitle items={purchaseItems} />

          <div className={style.badgeContainer}>
            <StoreCardBadge value={discount} />
          </div>

          <div className={style.imageContainer}>
            <img className={style.image} src={imageUrl} />
          </div>

          <div className={style.btnContainer}>
            <ButtonCommon
              onClick={onBuyClick}
              className={style.button}
              buttonColor="primary"
            >
              <span className={style.btnContent}>
                {price} {currency}
              </span>
            </ButtonCommon>
          </div>
        </div>
      }
    />
  );
};
