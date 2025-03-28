import { GameControllerComponent } from "./ui/game-controller/GameController";
import { GameOverComponent } from "./ui/game-over/GameOver";
import { useGame } from "../../hooks/game";
import { GameHistoryComponent } from "./ui/game-history/GameHistory";
import { EnergyEmptyUi } from "./ui/energy-empty/EnergyEmpty";
import { ChartLayout } from "./ui/layout/Layout";
import { EarnPageTimerUi } from "./ui/timer/Timer";
import { Bets } from "./ui/bets/Bets";
import { useLottie } from "../../hooks/lottie";
import { useState } from "react";
import { Chart } from "./ui/chart/Chart";

import style from "./Predict.module.scss";

const valueIsNotNull = (value: unknown): value is NonNullable<unknown> => {
  return value !== null && value !== undefined;
};

export const PredictPage = () => {
  const { lottie } = useLottie();

  const [canScroll, setCanScroll] = useState(true);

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

  const sliderActive = (active: boolean) => {
    setCanScroll(!active);
  };

  return (
    <div className={style.predictPage} can-scroll={canScroll.toString()}>
      <div className={style.wrapper}>
        <div className={style.graphLayout}>
          <div className={style.blur}></div>

          <div className={style.chartLayout}>
            <ChartLayout />
          </div>

          {isGameRun !== null && (
            <EarnPageTimerUi className={style.timerContainer} time={gameTime} />
          )}

          <div
            chart-container="result-animation"
            className={style.chartContainer}
          >
            {realtimeData.length > 0 && userInfoState && (
              <Chart
                data={realtimeData}
                height={200}
                isBlur={
                  win !== null ||
                  (userInfoState.energy < 1 && isGameRun === null)
                }
                isGameRun={isGameRun !== null}
                game={isGameRun}
                gameEndDelay={500}
                price={price}
                gameDuration={gameTime}
              />
            )}
          </div>

          <div className={style.gameResultContainer}>
            {win !== null && valueIsNotNull(lottie.rocketandcoins) && (
              <GameOverComponent
                hasMultiplayer={false}
                coinsWon={historyBets[0]?.winAmount + bet}
                isStreak={isStreak}
                streak={streak}
                price={price}
                lastPrise={lastPrice}
                win={win}
                rocketandcoins={lottie.rocketandcoins}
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
          isSliderActive={sliderActive}
        />
      </div>
    </div>
  );
};
