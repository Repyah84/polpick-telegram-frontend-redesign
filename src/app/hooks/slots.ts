/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useState } from "react";
import { slotMachineSpin } from "../api/slot-machine/spin";
import { PolPickSlot } from "../types/slot-machine/slot";
import { PolPickSlotMachineSpin } from "../types/slot-machine/spin";
import { useWs } from "./ws";
import { useAtomicState } from "./atomic-state";
import { PolPickWsEvenType } from "../types/ws/event.enum";
import { PolPickWsUserEvent } from "../types/ws/user.message";
import { PolPickUserInfo } from "../types/user/user-info";

const INITIAL_VALUE: PolPickSlot[] = [
  { name: "Coin Bag", value: "coin_bag" },
  { name: "Energy Refill", value: "energy_refill" },
  { name: "Multiplier 2xl", value: "multiplier_5x" },
];

const setAnimationTime = ({ reward }: PolPickSlotMachineSpin): number => {
  return reward &&
    reward.value !== "coin_bag" &&
    reward.value !== "coin_treasure"
    ? 1500
    : 3000;
};

export const useSlots = (userIno: PolPickUserInfo | null) => {
  const animationTime = useRef(3000);

  const { lastMessage } = useWs(userIno?.id, "user_state");

  const timerResult = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { state: userState, stateUpdate } = useAtomicState(userIno);

  const [gameStarted, setGameStarted] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [userBalanceBuffer, setUserBalanceBuffer] = useState(
    userIno?.balance ?? 0
  );
  const [slotsResult, setSlotsResult] = useState<PolPickSlotMachineSpin | null>(
    null
  );
  const [currentState, setCurrentState] =
    useState<PolPickSlot[]>(INITIAL_VALUE);
  const [previousState, setPreviousState] = useState(INITIAL_VALUE);

  useEffect(() => {
    if (userIno !== null) {
      stateUpdate({ ...userIno });
    }
  }, [userIno]);

  useEffect(() => {
    if (lastMessage === null) {
      return;
    }

    const message = JSON.parse(lastMessage.data);

    if (message.event === PolPickWsEvenType.USER_STATE) {
      const useState = message.data as PolPickWsUserEvent["data"];

      stateUpdate({
        energy: useState.energy,
        energyRefillTime: useState.energyRefillTime,
      });

      setUserBalanceBuffer(useState.balance);
    }
  }, [lastMessage]);

  useEffect(() => {
    if (!showResult) {
      return;
    }

    stateUpdate({ balance: userBalanceBuffer });
  }, [showResult]);

  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, []);

  const spin = async () => {
    setShowResult(false);

    return slotMachineSpin().then((slotsData) => {
      if (slotsData === null) {
        setShowResult(true);
        setGameStarted(false);

        return null;
      }

      setGameStarted(true);

      animationTime.current = setAnimationTime(slotsData);

      timerResult.current = setTimeout(() => {
        setShowResult(true);
        setGameStarted(false);
        setPreviousState(slotsData.slots);
      }, animationTime.current + 500);

      setSlotsResult(slotsData);
      setCurrentState(slotsData.slots);

      return slotsData;
    });
  };

  const clearTimer = () => {
    if (timerResult.current !== null) {
      clearTimeout(timerResult.current);
      timerResult.current = null;
    }
  };

  return {
    spin,
    currentState,
    previousState,
    slotsResult,
    userState,
    showResult,
    gameStarted,
    animationTime,
  };
};
