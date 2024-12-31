/* eslint-disable react-hooks/exhaustive-deps */
import { GameCoinsComponent } from "./ui/game-coins/GameCoins";
import { GameControllerComponent } from "./ui/game-controller/GameController";
import { GameOverComponent } from "./ui/game-over/GameOver";
import { useGame } from "../../hooks/game";
import { GameHistoryComponent } from "./ui/game-history/GameHistory";
import { EnergyEmptyUi } from "./ui/energy-empty/EnergyEmpty";
import { ChartLayout } from "./ui/layout/Layout";
import { useEffect, useRef, useState } from "react";
import { EarnPageTimerUi } from "./ui/timer/Timer";
import { PredictPageResolveComplete, PredictResolve } from "./Predict.resolve";
import { useSound } from "../../hooks/sounds";
import { WatchIconComponent } from "../../components/icons/watch/Watch";
import { SliderComponent } from "../../components/slider/Slider";
import { ChartComponent } from "./ui/chart/Chart";

import style from "./Predict.module.scss";

const valueIsNotNull = (value: unknown): value is NonNullable<unknown> => {
  return value !== null && value !== undefined;
};

const Predict = ({
  userInfo,
  rates,
  config,
  trading,
}: PredictPageResolveComplete) => {
  const rocketandcoins = useRef<unknown>(null);
  const chartRef = useRef(null);

  const {
    win,
    bet,
    price,
    streak,
    isStreak,
    gameTime,
    isGameRun,
    lastPrice,
    gameHistory,
    historyBets,
    pointerData,
    realtimeData,
    userInfoState,
    maxEnergyRefile,
    addBet,
    gameRunDown,
    gameRunUp,
  } = useGame({ config, rates, trading, userInfo });

  const { startPlaySound, startPlayWithFilter, stopSound } = useSound();

  useEffect(() => {
    import("../../../assets/lotties/rocketandcoins.json").then((module) => {
      rocketandcoins.current = module.default;
    });
  }, []);

  useEffect(() => {
    if (isGameRun === null) {
      startPlayWithFilter({
        soundKey: "bitcoinRate",
        filterType: "lowpass",
        filterValue: 500,
        loop: true,
      });
    } else {
      startPlaySound("bitcoinRate", true);
    }

    return () => {
      stopSound("bitcoinRate");
    };
  }, [isGameRun]);

  return (
    <div className={style.predictPage}>
      {realtimeData.length > 0 && (
        <>
          <div className={style.wrapper}>
            <div className={style.container}>
              {userInfoState && (
                <GameCoinsComponent
                  historyBets={historyBets}
                  balance={userInfoState.balance}
                  gameIsRun={isGameRun !== null}
                />
              )}
            </div>

            <div ref={chartRef} className={style.graphLayout}>
              <div className={style.chartLayout}>
                <ChartLayout />
              </div>

              <div className={style.timerContainer}>
                {isGameRun !== null && (
                  <EarnPageTimerUi
                    children={<WatchIconComponent />}
                    time={gameTime}
                    run={true}
                  />
                )}
              </div>

              <div className={style.chartContainer}>
                <ChartComponent
                  gameEndDelay={500}
                  time={gameTime}
                  price={price}
                  data={realtimeData}
                  game={isGameRun}
                  isBlur={
                    win !== null ||
                    (userInfoState.energy < 1 && isGameRun === null)
                  }
                />
              </div>

              <div className={style.gameResultContainer}>
                {win !== null && valueIsNotNull(rocketandcoins.current) && (
                  <GameOverComponent
                    hasMultiplayer={false}
                    coinsWon={historyBets[0]?.winAmount + bet}
                    isStreak={isStreak}
                    streak={streak}
                    price={price}
                    lastPrise={lastPrice}
                    win={win}
                    rocketandcoins={rocketandcoins.current}
                  />
                )}
              </div>

              <div className={style.energyEmptyContainer}>
                <EnergyEmptyUi
                  isShow={
                    userInfoState.energy < 1 &&
                    isGameRun === null &&
                    win === null
                  }
                  energyRefillTime={userInfoState.energyRefillTime}
                />
              </div>

              <div className={style.gameHistoryContainer}>
                <GameHistoryComponent data={gameHistory} />
              </div>
            </div>

            <GameControllerComponent
              win={win}
              lastPrise={lastPrice}
              gameState={isGameRun}
              energy={userInfoState.energy}
              maxEnergy={userInfoState.maxEnergy}
              isHasNotEnergy={userInfoState.energy < 1}
              refile={userInfoState.energyRefillTime}
              price={realtimeData[realtimeData.length - 1]?.y}
              betPrice={price}
              hasRefile={userInfoState.energy < maxEnergyRefile}
              gameStartDown={gameRunDown}
              gameStartUp={gameRunUp}
            />
          </div>

          <div className={style.sliderContainer}>
            <h5 className={style.sliderTitle}>Your Bet</h5>

            <SliderComponent
              disabled={isGameRun !== null || userInfoState.energy < 1}
              value={bet}
              pointerData={pointerData}
              onChange={addBet}
            />
          </div>
        </>
      )}
    </div>
  );
};

export const PredictPage = () => {
  const [loaderData, setLoaderData] =
    useState<PredictPageResolveComplete | null>(null);
  const [error, setError] = useState<null | string>(null);

  useEffect(() => {
    PredictResolve()
      .then((response) => {
        const [userInfo, rates, config, trading] = response;

        if (
          userInfo === null ||
          rates === null ||
          config === null ||
          trading === null
        ) {
          setError(
            "Earn page data ic not valid [PredictPage][useIfo, rates, config, trading]"
          );

          return;
        }

        setLoaderData({ userInfo, config, rates, trading });
      })
      .catch((error) => {
        setError(error);
      });
  }, []);

  return (
    <div className="__polpick-page__">
      {error !== null ? (
        <h3>{error}</h3>
      ) : loaderData !== null ? (
        <Predict {...loaderData} />
      ) : (
        <h3>Loading...</h3>
      )}
    </div>
  );
};
