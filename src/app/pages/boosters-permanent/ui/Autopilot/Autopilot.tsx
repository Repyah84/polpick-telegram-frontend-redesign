import { useEffect, useMemo, useRef, useState } from "react";
import { AutopilotButton } from "../AutopilotButton/AutopilotButton";
import { Counter } from "../../../boosters/ui/counter/Counter";
import { EarnComponent } from "../../../../components/earn/Earn";
import { useStore } from "../../../../hooks/store";
import { PolPickStoreAutoPilot } from "../../../../types/store/auto-pilot";
import { BOOSTERS_DESCRIPTIONS } from "../../../../const/boosters-descriptions";
import { Astronaut } from "../../../../types/astronaut/astronaut";

import AutopilotImage from "../../../../../assets/img/webp/alien.webp";
import SmallRocketImage from "../../../../../assets/img/webp/coin.webp";

import styles from "./Autopilot.module.scss";

interface Props {
  readonly astronaut: Astronaut;
  readonly autoPilot: PolPickStoreAutoPilot;
}

export const Autopilot = ({
  astronaut,
  autoPilot: {
    name,
    price,
    farmingRate,
    charges,
    type,
    isActive,
    chargesUsed,
    isPurchased,
    activeTime,
    maxFarm,
    receivedReward,
    boosterEndTime,
  },
}: Props) => {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const {
    buyItem,
    autoPilotCollectReward,
    autoPilotStart,
    getStoreItems,
    autoPilotStatus,
  } = useStore();

  const clearTime = useMemo(() => {
    const timeDifference = Math.max(boosterEndTime - new Date().getTime(), 0);

    const rest = timeDifference % 1000;

    return rest === 0 ? timeDifference : timeDifference - rest + 1000;
  }, [boosterEndTime]);

  const isUserHaveLevel2 = astronaut.level >= 2;
  const description = BOOSTERS_DESCRIPTIONS[type];
  const showFarm =
    isPurchased && isUserHaveLevel2 && (isActive || !receivedReward);
  const initialFarmedCoins =
    (maxFarm * (activeTime - (clearTime > 0 ? clearTime : 0))) / activeTime;
  const isAllChargesUsed = charges === chargesUsed;
  const opacity = !isUserHaveLevel2 ? styles.opacity60 : "";
  const farmPerSecond = (maxFarm / activeTime) * 1000;
  const hasPrice = !isUserHaveLevel2 || (isUserHaveLevel2 && !isPurchased);
  const isBtnDisabled = (isAllChargesUsed && !isActive) || !isUserHaveLevel2;

  const [autopilotFarmedCoins, setAutopilotFarmedCoins] =
    useState<number>(initialFarmedCoins);

  const timerStart = () => {
    timer.current = setInterval(() => {
      setAutopilotFarmedCoins((prev) => prev + farmPerSecond);
    }, 1000);
  };

  const clearTimer = () => {
    if (timer.current === null) {
      return;
    }

    clearInterval(timer.current);

    timer.current = null;
  };

  useEffect(() => {
    if (isActive) {
      timerStart();
    }

    return () => {
      clearTimer();
    };
  }, [isActive]);

  const onCollect = async () => {
    await autoPilotCollectReward();
    await getStoreItems();
  };

  const onStart = async () => {
    await autoPilotStart();
    await getStoreItems();
    setAutopilotFarmedCoins(0);
  };

  const timerOver = async () => {
    await autoPilotStatus();
    await getStoreItems();
  };

  const onButtonClick = () => {
    if (isUserHaveLevel2 && !isPurchased) {
      buyItem(type);
      return;
    }

    if (receivedReward && !isAllChargesUsed) {
      onStart();
      return;
    }

    if (isPurchased && !isActive && !receivedReward) {
      onCollect();
      return;
    }
  };

  return (
    <div
      className={`${styles.card} ${
        !isUserHaveLevel2 ||
        !isPurchased ||
        (isAllChargesUsed && receivedReward)
          ? styles.unactive
          : ""
      }  ${isActive ? styles.active : ""}`}
    >
      <div className={`${styles.headerContainer} ${opacity}`}>
        <h2 className={styles.header}>{name}</h2>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.reward}>
        <div className={styles.imageContainer}>
          <img src={AutopilotImage} className={`${styles.avatar} ${opacity}`} />
        </div>

        <div className={styles.rewardItem}>
          {(!isUserHaveLevel2 || !isPurchased) && (
            <>
              <EarnComponent value={farmingRate} className={styles.earn} />
              <div className={styles.perHr}>per hr</div>
            </>
          )}
          <Counter
            total={charges}
            used={chargesUsed}
            className={styles.count}
            id={
              !isUserHaveLevel2 ||
              !isPurchased ||
              (isAllChargesUsed && receivedReward)
                ? styles.countGray
                : ""
            }
          />
        </div>
      </div>

      {showFarm && (
        <div className={styles.wrapper}>
          <div className={styles.farmedCoinsBg} />

          <div className={styles.farmedCoinsWrapper}>
            <div className={styles.coinIcon}>
              <img src={SmallRocketImage} alt="coin" />
            </div>
            <div className={styles.autopilotCoins}>
              <span className={styles.farmedCoins}>
                {autopilotFarmedCoins.toFixed(0)}/
              </span>
              <span className={styles.maxFarmedCoins}>{maxFarm}</span>
            </div>
          </div>
        </div>
      )}

      {!isUserHaveLevel2 && (
        <p className={styles.warning}>Reach level 2 to unlock</p>
      )}

      <AutopilotButton
        clearTime={clearTime}
        hasPrice={hasPrice}
        isActive={isActive}
        isAllChargesUsed={isAllChargesUsed}
        isBtnDisabled={isBtnDisabled}
        isUserHaveLevel2={isUserHaveLevel2}
        onButtonClick={onButtonClick}
        receivedReward={receivedReward}
        timerOver={timerOver}
        price={price}
      />
    </div>
  );
};
