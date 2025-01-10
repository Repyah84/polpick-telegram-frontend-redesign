import { EarnComponent } from "../../../../../../components/earn/Earn";
import { topItem as image } from "../../../../../../layout/app-layout/AppImages";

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
