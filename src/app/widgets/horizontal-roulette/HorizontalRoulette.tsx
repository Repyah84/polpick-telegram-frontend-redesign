import { CSSProperties, Fragment, useEffect, useMemo, useState } from "react";
import { RouletteCard } from "./ui/roulette-card/RouletteCard";
import { ChestRewardsResponse } from "../../types/chest/get-chest-rewards-response";

import ArrowDownIcon from "../../../assets/img/svg/roulette/arrow-down.svg";
import ArrowUpIcon from "../../../assets/img/svg/roulette/arrow-up.svg";
import TopWavesIcon from "../../../assets/img/svg/roulette/top-waves.svg";
import BottomWavesIcon from "../../../assets/img/svg/roulette/bottom-waves.svg";

import styles from "./HorizontalRoulette.module.scss";

const createDuplicates = (chestRewards: ChestRewardsResponse[]) => {
  const array = [];

  const images = (
    <div className={styles.row}>
      {chestRewards?.map((chestReward, index) => (
        <RouletteCard
          key={index}
          background={index % 2 === 0 ? "orange" : "blue"}
          rewards={chestReward.data}
          imageUrl={chestReward.rewardUrl}
        />
      ))}
    </div>
  );

  // use in case when we have an even number of rewards (currently 20 * 20)
  // and this will be +1 for correct reflecting the roulette cards
  const SingleElement = (
    <div className={styles.row}>
      {chestRewards?.slice(0, 1).map((chestReward, index) => (
        <RouletteCard
          key={index}
          background={index % 2 === 0 ? "orange" : "blue"}
          rewards={chestReward.data}
          imageUrl={chestReward.rewardUrl}
        />
      ))}
    </div>
  );

  for (let i = 0; i < 20; i++) {
    array.push(images);
  }

  return [...array, SingleElement];
};

const ANIMATION_TIME = 6000;

const ORDER = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];

interface Props {
  readonly chestRewards: ChestRewardsResponse[];
  readonly chestRewardIndex: number | undefined;
  readonly rouletteStop: () => void;
}

export const HorizontalRoulette = ({
  chestRewards,
  chestRewardIndex,
  rouletteStop,
}: Props) => {
  const [style, setStyle] = useState<CSSProperties>();

  const allValues = useMemo(
    () => createDuplicates(chestRewards),
    [chestRewards]
  );

  useEffect(() => {
    if (chestRewardIndex === undefined) {
      return;
    }

    const object = {
      x: Math.floor(Math.random() * 50) / 100,
      y: Math.floor(Math.random() * 20) / 100,
    };

    const position = ORDER.indexOf(chestRewardIndex + 1);
    const rows = 12;
    const cardWidth = 150;
    const landingPosition = 15 * rows * cardWidth + position * cardWidth;

    setStyle({
      transition: `all ${ANIMATION_TIME}ms cubic-bezier(0, ${object.x}, ${object.y}, 1)`,
      transform: `translate3d(${-landingPosition}px, 0, 0)`,
    });

    const timer = setTimeout(() => {
      rouletteStop();
    }, ANIMATION_TIME + 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [chestRewardIndex]);

  return (
    <div className={styles.rouletteContainer}>
      <div className={styles.topWaves}>
        <img src={TopWavesIcon} alt="Top Waves" className={styles.wave} />
      </div>

      <div className={styles.arrowDown}>
        <img src={ArrowDownIcon} alt="Arrow Down" className={styles.arrow} />
      </div>

      <div className={styles.arrowUp}>
        <img src={ArrowUpIcon} alt="Arrow Down" className={styles.arrow} />
      </div>

      <div className={styles.bottomWaves}>
        <img src={BottomWavesIcon} alt="Bottom Waves" className={styles.wave} />
      </div>

      <div className={styles.ovalMask}>
        <div className={styles.rouletteWrapper}>
          <div style={style} className={styles.wheel}>
            {allValues.map((element, idx) => (
              <Fragment key={idx}>{element}</Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
