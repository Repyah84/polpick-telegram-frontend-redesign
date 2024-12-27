import image from "../../../../../../../assets/img/webp/slots-top.webp";
import { EarnComponent } from "../../../../../../components/earn/Earn";

import style from "./SlotsHeader.module.scss";

interface Props {
  readonly rewardValue?: string;
  readonly totalCoins?: number | null;
  readonly showResult: boolean;
}

export const SlotsTopItem = ({
  rewardValue,
  totalCoins,
  showResult,
}: Props) => {
  return (
    <div className={style.slotsHeader}>
      <div className={style.reward}>
        {showResult &&
          ((totalCoins && <EarnComponent value={totalCoins} size="sm" />) ||
            rewardValue ||
            "Better luck next time!")}
      </div>

      <img className={style.image} src={image} />
    </div>
  );
};
