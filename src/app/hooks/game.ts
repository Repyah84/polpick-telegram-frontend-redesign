import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GameActionTime } from "../types/game-type";
import { PolPickWsEvenType } from "../types/ws/event.enum";
import { PolPickWsRateEvent } from "../types/ws/rate";
import { PolPickWsStartEvent } from "../types/ws/start";
import { Pointer } from "../components/slider/Slider";
import { PolPickWsUserEvent } from "../types/ws/user.message";
import { PolPickWsGameEvent } from "../types/ws/game.message";
import { PolPickGame } from "../types/game";
import { useMetrics } from "./metrics";
import { PolPickChartDataPoint } from "../pages/predict/ui/chart/types/data";
import { PredictResolve } from "../pages/predict/Predict.resolve";
import { PolPickRate } from "../types/rates/rate";
import { PolPickConfig } from "../types/config";
import { useUserInfo } from "./user-info";
import { useWs } from "./ws";
import { useGames } from "./games";
import { useSound } from "./sounds";

export const useGame = () => {
  const closeGameResultRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const gameEndDelayRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { trackEvent } = useMetrics({
    header: "Graph",
    data: {
      ["Graph"]: "View",
    },
  });

  const { updateGames } = useGames();
  const { startPlaySound, startPlayWithFilter, stopSound } = useSound();

  const { userData: userInfoState, updateUserData } = useUserInfo();
  const { lastMessage, inSendMessage } = useWs([
    "user_state",
    "game_state",
    "rate",
  ]);

  //TODO refactor make one object state
  const [config, setConfig] = useState<PolPickConfig | null>(null);
  const [rates, setRates] = useState<PolPickRate[] | null>(null);
  const [win, setWin] = useState<boolean | null>(null);
  const [isGameRun, setIsGameRun] = useState<GameActionTime>(null);
  const [realtimeData, setRealtimeData] = useState<PolPickChartDataPoint[]>([]);
  const [price, setPrice] = useState<number>(0);
  const [lastPrice, setLatsPrice] = useState(0);
  const [bet, setBet] = useState(0);

  const [gameHistory, setGameHistory] = useState<boolean[]>([]);
  const [historyBets, setHistoryBets] = useState<PolPickGame[]>([]);
  const [isStreak, setIsStreak] = useState(false);
  const [streak, setStreak] = useState(0);
  const [gameRun, setGameRun] = useState(0);

  const pointerData: Pointer[] = useMemo(() => {
    if (config === null) {
      return [];
    }

    const { betAmounts } = config;

    return [
      { position: 5, value: betAmounts[0] },
      { position: 25, value: betAmounts[1] },
      { position: 50, value: betAmounts[2] },
      { position: 75, value: betAmounts[3] },
      { position: 95, value: betAmounts[4] },
    ];
  }, [config]);

  const gameTime = useMemo(() => {
    if (config === null) {
      return 0;
    }

    return config.gameDuration * 1000;
  }, [config]);

  const lastDataElement = useMemo(() => {
    const index = realtimeData.length - 1;

    if (index === -1) {
      return null;
    }

    return realtimeData[index];
  }, [realtimeData]);

  useEffect(() => {
    void PredictResolve().then((response) => {
      const [rates, config, tradingGraph] = response;

      setRates(rates);

      setConfig(config);

      if (tradingGraph !== null) {
        setHistoryBets(() => tradingGraph.items);

        setGameHistory(() =>
          tradingGraph.items
            .slice(0, 5)
            .map(({ finishPrice, startPrice }) => finishPrice - startPrice > 0)
            .reverse()
        );
      }
    });

    return () => {
      setIsGameRun(null);
    };
  }, []);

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

    const message = JSON.parse(lastMessage.data as string);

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

      updateUserData(useState);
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
    updateGames({ predictResult: win });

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

  useEffect(() => {
    updateGames({ gameIsRun: isGameRun });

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

  const sendWsMessage = (betType: GameActionTime) => {
    if (
      userInfoState === null ||
      userInfoState.energy < 1 ||
      isGameRun !== null ||
      lastDataElement === null
    ) {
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
        userId: userInfoState.id,
      },
    } satisfies PolPickWsStartEvent;

    setPrice(price);

    inSendMessage(data);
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
    pointerData,
    gameHistory,
    realtimeData,
    userInfoState,
    lastDataElement,
    addBet,
    gameRunUp,
    gameRunDown,
  };
};
