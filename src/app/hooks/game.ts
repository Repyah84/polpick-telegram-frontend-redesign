import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GameActionTime } from "../types/game-type";
import { useWs } from "./ws";
import { PolPickWsEvenType } from "../types/ws/event.enum";
import { PolPickWsRateEvent } from "../types/ws/rate";
import { PolPickWsStartEvent } from "../types/ws/start";
import { Pointer } from "../components/slider/Slider";
import { PolPickWsUserEvent } from "../types/ws/user.message";
import { PolPickWsGameEvent } from "../types/ws/game.message";
import { PolPickGame } from "../types/game";
import { useMetrics } from "./metrics";
import { PredictPageResolveComplete } from "../pages/predict/Predict.resolve";
import { PolPickChartDataPoint } from "../pages/predict/ui/chart/types/data";

export const useGame = ({
  userInfo,
  config,
  rates,
  trading,
}: PredictPageResolveComplete) => {
  const { trackEvent } = useMetrics({
    header: "Graph",
    data: {
      ["Graph"]: "View",
    },
  });

  const { wsStateConnection, lastMessage, sendMessage } = useWs(
    userInfo.id,
    "game_state",
    "user_state",
    "rate"
  );

  const pointerData: Pointer[] = useMemo(() => {
    const { betAmounts } = config;

    return [
      { position: 5, value: betAmounts[0] },
      { position: 25, value: betAmounts[1] },
      { position: 50, value: betAmounts[2] },
      { position: 75, value: betAmounts[3] },
      { position: 95, value: betAmounts[4] },
    ];
  }, [config]);

  const closeGameResultRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const gameEndDelayRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  //TODO refactor make one object state
  const [win, setWin] = useState<boolean | null>(null);
  const [isGameRun, setIsGameRun] = useState<GameActionTime>(null);
  const [realtimeData, setRealtimeData] = useState<PolPickChartDataPoint[]>([]);
  const [price, setPrice] = useState<number>(0);
  const [lastPrice, setLatsPrice] = useState(0);
  const [bet, setBet] = useState(pointerData[0].value);
  const [userInfoState, setUserIfoState] = useState(userInfo);
  const [gameHistory, setGameHistory] = useState(
    trading.items
      .map(({ finishPrice, startPrice }) => finishPrice - startPrice > 0)
      .slice(-5)
      .reverse()
  );
  const [historyBets, setHistoryBets] = useState<PolPickGame[]>(trading.items);
  const [isStreak, setIsStreak] = useState(false);
  const [streak, setStreak] = useState(0);
  const [gameRun, setGameRun] = useState(0);

  const lastDataElement = realtimeData[realtimeData.length - 1];
  const gameTime = config.gameDuration * 1000;
  const maxEnergyRefile = userInfo.maxEnergy;

  useEffect(() => {
    if (rates === null) {
      return;
    }

    const newData = rates.map<PolPickChartDataPoint>(({ rate, timestamp }) => ({
      x: new Date(timestamp).getTime(),
      y: rate,
    }));

    setRealtimeData(newData);
  }, [rates]);

  useEffect(() => {
    if (lastMessage === null) {
      return;
    }

    const message = JSON.parse(lastMessage.data);

    if (message.event === PolPickWsEvenType.RATES) {
      const { rate, timestamp } = message.data as PolPickWsRateEvent["data"];

      setRealtimeData((state) => {
        if (isGameRun === null && state.length > 240) {
          return [...state, { x: timestamp, y: rate }].slice(-60);
        }

        return [...state, { x: timestamp, y: rate }];
      });
    }

    if (message.event === PolPickWsEvenType.USER_STATE) {
      const useState = message.data as PolPickWsUserEvent["data"];

      setUserIfoState((state) => ({ ...state, ...useState }));
    }

    if (message.event === PolPickWsEvenType.GAME_STATE) {
      const gameState = message.data as PolPickWsGameEvent["data"];

      if (gameState.isFinished) {
        gameEndDelayRef.current = setTimeout(() => {
          setWin(gameState.isWin ?? null);

          setLatsPrice(gameState.finishPrice ?? 0);

          setHistoryBets((state) => {
            return [gameState as PolPickGame, ...state];
          });

          setGameHistory((state) => {
            if (gameState.finishPrice) {
              return [
                ...state,
                gameState.finishPrice - gameState.startPrice > 0,
              ].slice(-5);
            }

            return state;
          });

          setIsStreak(gameState.isStreak ?? false);

          setStreak(gameState.streak ?? 0);

          setIsGameRun(null);

          setGameRun((value) => value + 1);

          trackEvent({
            header: "Graph Game",
            data: {
              ["Graph Game"]: `Result`,
              ["Graph Game Result"]: `${gameState.isWin ? "Win" : "Lose"}`,
              ["Graph Game Date"]: `${gameState.endTime}`,
              ["Graph Game Bet"]: `${gameState.bet}`,
              ["Graph Game Bet Type"]: `${gameState.betType}`,
              ["Graph Game ID"]: `${gameState.gameId}`,
              ["Graph Game Start Price"]: `${gameState.startPrice}`,
              ["Graph Game Finish Price"]: `${gameState.finishPrice}`,
              ["Graph Game Result Win Amount"]: `${gameState.winAmount}`,
              ["Graph Game Streak"]: `${gameState.streak}`,
            },
          });
        }, 500);

        return;
      }

      setIsGameRun(gameState.betType);

      return () => {
        if (gameEndDelayRef.current === null) {
          return;
        }

        clearTimeout(gameEndDelayRef.current);
        gameEndDelayRef.current = null;
      };
    }
  }, [lastMessage]);

  useEffect(() => {
    closeGameResultRef.current = setTimeout(() => {
      setWin(null);

      return () => {
        if (closeGameResultRef.current === null) {
          return;
        }

        clearTimeout(closeGameResultRef.current);
        closeGameResultRef.current = null;
      };
    }, 5000);
  }, [win]);

  const sendWsMessage = (betType: GameActionTime) => {
    if (userInfoState.energy < 1 || isGameRun !== null) {
      return;
    }

    setWin(null);

    const price = lastDataElement.y;

    const data = {
      event: PolPickWsEvenType.START,
      data: {
        bet,
        betType,
        price,
        startTime: new Date(lastDataElement.x).toISOString(),
        userId: userInfo.id,
      },
    } satisfies PolPickWsStartEvent;

    setPrice(price);

    sendMessage(JSON.stringify(data));
  };

  const gameRunUp = () => {
    sendWsMessage("up");
  };

  const gameRunDown = () => {
    sendWsMessage("down");
  };

  const addBet = useCallback((value: number) => {
    setBet(value);
  }, []);

  return {
    bet,
    win,
    price,
    streak,
    gameRun,
    gameTime,
    isStreak,
    isGameRun,
    lastPrice,
    historyBets,
    lastMessage,
    pointerData,
    gameHistory,
    realtimeData,
    userInfoState,
    maxEnergyRefile,
    wsStateConnection,
    addBet,
    gameRunUp,
    gameRunDown,
  };
};
