import { PolPickLeaderBoardRewardsType } from "../../types/leader-boards/rewards-type";
import { ReactNode } from "react";

import style from "./Reward.module.scss";

interface Props {
  readonly type: PolPickLeaderBoardRewardsType;
  readonly legendaryChest: ReactNode;
  readonly coins: ReactNode;
  readonly commonChest: ReactNode;
  readonly amount: ReactNode;
}

export const RewardWidget = ({
  type,
  legendaryChest,
  commonChest,
  coins,
  amount,
}: Props) => {
  if (type === "legendary_chest") {
    return (
      <div className={style.container}>
        {legendaryChest} <span className={style.primary}>{amount}</span>
      </div>
    );
  }

  if (type === "common_chest") {
    return (
      <div className={style.container}>
        {commonChest} <span className={style.secondary}>{amount}</span>
      </div>
    );
  }

  if (type === "coins") {
    return (
      <div className={style.container}>
        {coins} <span className={style.accept}>{amount}</span>
      </div>
    );
  }

  return <></>;
};
