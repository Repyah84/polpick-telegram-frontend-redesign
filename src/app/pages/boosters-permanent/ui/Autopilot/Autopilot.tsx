import { useEffect, useRef, useState } from "react";

import { Counter } from "../../../boosters/ui/counter/Counter";
import { EarnComponent } from "../../../../components/earn/Earn";
import { TimerComponent } from "../../../../components/timer/Timer";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";

import { useStore } from "../../../../hooks/store";

import { PolPickStoreAutoPilot } from "../../../../types/store/auto-pilot";

import { BOOSTERS_DESCRIPTIONS } from "../../../../const/boosters-descriptions";

import styles from "./Autopilot.module.scss";

import AutopilotImage from "../../../../../assets/img/webp/autopilot.webp";

import SmallRocketImage from "../../../../../assets/img/webp/coin.webp";

export const AutopilotCard = ({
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
}: PolPickStoreAutoPilot) => {
  // TODO: update after Hero page will be done
  const isUserHaveLevel2 = true;
  const timeDifference = Math.max(boosterEndTime - new Date().getTime(), 0);
  const rest = timeDifference % 1000;
  const clearTime = rest === 0 ? timeDifference : timeDifference - rest + 1000;
  const {
    buyItem,
    autoPilotCollectReward,
    autoPilotStart,
    getStoreItems,
    autoPilotStatus,
  } = useStore();
  const description = BOOSTERS_DESCRIPTIONS[type];
  const showFarm =
    isPurchased && isUserHaveLevel2 && (isActive || !receivedReward);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initialFarmedCoins =
    (maxFarm * (activeTime - (clearTime > 0 ? clearTime : 0))) / activeTime;
  const [autopilotFarmedCoins, setAutopilotFarmedCoins] =
    useState<number>(initialFarmedCoins);
  const isAllChargesUsed = charges === chargesUsed;
  const opacity = !isUserHaveLevel2 ? styles.opacity60 : "";
  const [startTimer, setStartTimer] = useState(false);
  const farmPerSecond = (maxFarm / activeTime) * 1000;

  const timerStart = () => {
    timer.current = setInterval(() => {
      setAutopilotFarmedCoins((prev) => {
        return prev + farmPerSecond;
      });
    }, 1000);
  };

  const clearTimer = () => {
    if (timer.current === null) {
      return;
    }

    clearTimeout(timer.current);

    timer.current = null;
  };

  useEffect(() => {
    if (isActive) {
      setStartTimer(true);
    }
  }, []);

  useEffect(() => {
    console.log({
      startTimer,
    });

    if (startTimer) {
      timerStart();
    }

    return () => {
      clearTimer();
    };
  }, [startTimer]);

  const onCollect = async () => {
    await autoPilotCollectReward();
    await getStoreItems();
  };

  const onStart = async () => {
    await autoPilotStart();
    setStartTimer(true);
    await getStoreItems();
    setAutopilotFarmedCoins(0);
  };

  const timerOver = async () => {
    clearTimer();
    setStartTimer(false);
    await autoPilotStatus();
    await getStoreItems();
  };

  const getButton = () => {
    if (!isUserHaveLevel2) {
      return (
        <>
          <ButtonCommon buttonColor="disabled" className={styles.button}>
            <div className={styles.buttonContent}>
              Locked <EarnComponent value={price} className={styles.coins} />
            </div>
          </ButtonCommon>
        </>
      );
    }

    if (isUserHaveLevel2 && !isPurchased) {
      return (
        <ButtonCommon
          buttonColor="primary"
          className={styles.button}
          onClick={() => {
            buyItem(type);
          }}
        >
          <div className={styles.buttonContent}>
            Buy <EarnComponent value={price} className={styles.coins} />
          </div>
        </ButtonCommon>
      );
    }

    if (isPurchased && !isActive && !receivedReward) {
      return (
        <ButtonCommon
          buttonColor="primary"
          className={styles.button}
          onClick={onCollect}
        >
          <div className={styles.collectButtonContent}>Collect</div>
        </ButtonCommon>
      );
    }

    if (receivedReward && !isAllChargesUsed) {
      return (
        <ButtonCommon
          buttonColor="primary"
          className={styles.button}
          onClick={onStart}
        >
          <span className={styles.collectButtonContent}>Start</span>
        </ButtonCommon>
      );
    }

    if (isAllChargesUsed && !isActive) {
      return (
        <ButtonCommon buttonColor="disabled" className={styles.button}>
          <span
            className={styles.buttonRefreshContent}
            style={{ color: "rgba(255, 255, 255, 1)" }}
          >
            <span style={{ marginRight: "4px" }}>You raced limit</span>
          </span>
        </ButtonCommon>
      );
    }

    if (isActive) {
      return (
        <ButtonCommon buttonColor="accept" className={styles.button}>
          <span className={styles.buttonRefreshContent}>
            <span style={{ marginRight: "4px" }}>Active</span>
            <TimerComponent run={true} time={clearTime} timerOver={timerOver} />
          </span>
        </ButtonCommon>
      );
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
      <img
        src={AutopilotImage}
        alt="autopilot"
        className={`${styles.avatar} ${opacity}`}
      />

      <div className={`${styles.headerContainer} ${opacity}`}>
        <h2 className={styles.header}>{name}</h2>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.reward}>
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
                {autopilotFarmedCoins.toFixed(0)} /{" "}
              </span>
              <span className={styles.maxFarmedCoins}>{maxFarm}</span>
            </div>
          </div>
        </div>
      )}

      {!isUserHaveLevel2 && (
        <p className={styles.warning}>Reach level 2 to unlock</p>
      )}

      <div className={styles.buttonContainer}>{getButton()}</div>
    </div>
  );
};
