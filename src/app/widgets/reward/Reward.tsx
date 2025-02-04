import { PolPickLeaderBoardRewardsType } from "../../types/leader-boards/rewards-type";
import { memo, ReactNode } from "react";

import style from "./Reward.module.scss";

interface Props {
  readonly type: PolPickLeaderBoardRewardsType;
  readonly legendaryChest: ReactNode;
  readonly coins: ReactNode;
  readonly commonChest: ReactNode;
  readonly amount: ReactNode;
  readonly currentColor?: boolean;
}

export const RewardWidget = memo(
  ({
    type,
    legendaryChest,
    commonChest,
    coins,
    amount,
    currentColor = false,
  }: Props) => {
    const typesView: { [key in PolPickLeaderBoardRewardsType]: ReactNode } = {
      coins: coins,
      common_chest: commonChest,
      legendary_chest: legendaryChest,
    };

    return (
      <div className={style.container}>
        {typesView[type]}

        <span
          is-current-color={currentColor.toString()}
          has-type={type}
          className={style.title}
        >
          {amount}
        </span>
      </div>
    );
  }
);
