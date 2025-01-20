import { GameControllerComponent } from "./ui/game-controller/GameController";
import { GameOverComponent } from "./ui/game-over/GameOver";
import { useGame } from "../../hooks/game";
import { GameHistoryComponent } from "./ui/game-history/GameHistory";
import { EnergyEmptyUi } from "./ui/energy-empty/EnergyEmpty";
import { ChartLayout } from "./ui/layout/Layout";
import { useEffect, useRef } from "react";
import { EarnPageTimerUi } from "./ui/timer/Timer";
import { Bets } from "./ui/bets/Bets";
import { ChartComponent } from "./ui/chart/Chart";
import { useSound } from "../../hooks/sounds";

import style from "./Predict.module.scss";

const valueIsNotNull = (value: unknown): value is NonNullable<unknown> => {
  return value !== null && value !== undefined;
};

export const PredictPage = () => {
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
    lastDataElement,
    addBet,
    gameRunDown,
    gameRunUp,
  } = useGame();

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
      <div className={style.wrapper}>
        <div ref={chartRef} className={style.graphLayout}>
          <div className={style.chartLayout}>
            <ChartLayout />
          </div>

          {isGameRun !== null && (
            <EarnPageTimerUi className={style.timerContainer} time={gameTime} />
          )}

          <div className={style.chartContainer}>
            {realtimeData.length > 0 && userInfoState && (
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
            )}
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
            {userInfoState && (
              <EnergyEmptyUi
                isShow={
                  userInfoState.energy < 1 &&
                  isGameRun === null &&
                  win === null &&
                  realtimeData.length > 0
                }
                energyRefillTime={userInfoState.energyRefillTime}
              />
            )}
          </div>

          <div className={style.gameHistoryContainer}>
            <GameHistoryComponent data={gameHistory} />
          </div>
        </div>

        <GameControllerComponent
          win={win}
          lastPrise={lastPrice}
          gameState={isGameRun}
          userInfo={userInfoState}
          price={lastDataElement?.y ?? 0}
          betPrice={price}
          gameStartDown={gameRunDown}
          gameStartUp={gameRunUp}
        />
      </div>

      <div className={style.betsContainer}>
        <Bets
          bet={bet}
          betsHistory={historyBets}
          betsDisabled={
            isGameRun !== null ||
            (userInfoState !== null && userInfoState.energy < 1)
          }
          className={style.bets}
          pointerData={pointerData}
          onBetChange={addBet}
        />
      </div>
    </div>
  );
};
