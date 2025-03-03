import { DetailedHTMLProps, HTMLAttributes } from "react";
import { ChestContains } from "../chest-contains/ChestContains";
import { HorizontalRoulette } from "../horizontal-roulette/HorizontalRoulette";
import { mergeClassNames } from "../../libs/spinner/utils";
import { ChestType } from "../../types/chest/chest-type";
import { ChestRewardsResponse } from "../../types/chest/get-chest-rewards-response";

import style from "./ChestOpen.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly chestType: ChestType;
  readonly chestImage: string;
  readonly chestRewards: ChestRewardsResponse[];
  readonly chestRewardIndex?: number;
  readonly rouletteStop: () => void;
};

export const ChestOpen = ({
  chestImage,
  chestRewards,
  chestType,
  chestRewardIndex,
  className,
  rouletteStop,
  ...props
}: Props) => {
  return (
    <div
      className={mergeClassNames(style.popupOpenChest, className)}
      {...props}
    >
      <div className={style.container}>
        <div className={style.chestContainsContainer}>
          <ChestContains
            type={chestType}
            className={style.chestContains}
            imageUrl={chestImage}
          />
        </div>

        <p className={style.description}>
          Lorem ipsum dolor sit amet consectetur. Amet enim nullam vitae gravida
          dui aliquam. Quam quis sed quam magna gravida.
        </p>
      </div>

      <div className={style.horizontalRoulette}>
        <HorizontalRoulette
          chestRewards={chestRewards}
          chestRewardIndex={chestRewardIndex}
          rouletteStop={rouletteStop}
        />
      </div>
    </div>
  );
};
