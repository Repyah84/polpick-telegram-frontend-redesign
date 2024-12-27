/* eslint-disable react-hooks/exhaustive-deps */
import { WinHeader } from "./ui/header/Header";
import { SlotMachine } from "./ui/slot-machine/SlotMachine";
// import { useNavigate } from "react-router-dom";
// import { PolPickPages } from "../../types/pages.enum";
import { useSlots } from "../../hooks/slots";
import { SlotsAnimation } from "./ui/slot-machine/ui/animations/Animations";
import { useEffect, useRef, useState } from "react";
import { PolPickSlotValue } from "../../types/slot-machine/slot-value";
import { useStore } from "../../hooks/store";
import { SpinPageResolveComplete, SpinResolve } from "./Spin.resolve";
import { useLongPress } from "../../hooks/long-press";
import { SlotCounterRef } from "../../libs/spinner/types/common";
import { ANIMATION_LOADER_DATA } from "./LottieLoader";
import { useSound } from "../../hooks/sounds";
import { SoundDataKey } from "../../contexts/sound";
import { useMetrics } from "../../hooks/metrics";
import { usePopup } from "../../hooks/popup";

import style from "./Spin.module.scss";

type LottiePosition = {
  readonly top: string | number;
  readonly left: string | number;
  readonly right: string | number;
};

export const Spin = ({
  userInfo,
  autopilotStatus,
}: SpinPageResolveComplete) => {
  const soundResult = useRef<Map<PolPickSlotValue, SoundDataKey>>(
    new Map([
      ["coin_bag", "slotWinCoin"],
      ["coin_treasure", "slotWinCoins"],
      ["common_chest", "slotWinChest"],
      ["legendary_chest", "slotWinChestLeg"],
      ["energy_refill", "slotWinEnergy"],
      ["multiplier_2x", "slotWinMultiplayer2"],
      ["multiplier_3x", "slotWinMultiplayer3"],
      ["multiplier_5x", "slotWinMultiplayer5"],
      ["energy_fixed", "slotWinEnergy"],
    ])
  );

  const animationPosition = useRef<Map<PolPickSlotValue, LottiePosition>>(
    new Map([
      [
        "coin_bag",
        {
          top: "-30%",
          left: 0,
          right: 0,
        },
      ],
      [
        "coin_treasure",
        {
          top: "-40%",
          left: 0,
          right: 0,
        },
      ],
      [
        "common_chest",
        {
          top: "-65%",
          left: 0,
          right: 0,
        },
      ],
      [
        "energy_refill",
        {
          top: "3%",
          left: "30%",
          right: "30%",
        },
      ],
      [
        "energy_fixed",
        {
          top: "3%",
          left: "30%",
          right: "30%",
        },
      ],
      [
        "legendary_chest",
        {
          top: "-65%",
          left: 0,
          right: 0,
        },
      ],
      [
        "multiplier_2x",
        {
          top: "-260px",
          left: 0,
          right: 0,
        },
      ],
      [
        "multiplier_3x",
        {
          top: "-260px",
          left: 0,
          right: 0,
        },
      ],
      [
        "multiplier_5x",
        {
          top: "-260px",
          left: 0,
          right: 0,
        },
      ],
    ])
  );

  const animationsData = useRef<Record<PolPickSlotValue, unknown>>(
    {} as Record<PolPickSlotValue, unknown>
  );
  const counterRef = useRef<SlotCounterRef | null>(null);

  // const navigate = useNavigate();

  const { trackEvent } = useMetrics({
    header: "Slot",
    data: {
      ["Slot"]: "View",
    },
  });

  const { autoPilotCollectReward } = useStore();

  const {
    userState,
    slotsResult,
    currentState,
    previousState,
    showResult,
    gameStarted,
    animationTime,
    spin,
  } = useSlots(userInfo);

  const { openPopup } = usePopup();

  const [showAnimation, setShowAnimation] = useState(false);

  const { handlers, isLongPress, setIsLongPress } = useLongPress(300);

  const { startPlaySound } = useSound();

  const hasAutoPilotBadge =
    autopilotStatus.active ||
    autopilotStatus.farmedReward === autopilotStatus.maxFarm;

  useEffect(() => {
    void fetchAnimation();
  }, []);

  useEffect(() => {
    setShowAnimation(showResult);

    // if (slotsResult) {
    //   changeState({ slotIsRun: !showResult });
    // }

    if (slotsResult && !slotsResult.reward && isLongPress) {
      onSpin();
    }

    if (showResult && slotsResult && slotsResult.reward) {
      const result = soundResult.current.get(slotsResult.reward.value);

      if (result) {
        startPlaySound(result);
      }
    }

    return () => {
      // changeState({ slotIsRun: false });

      setShowAnimation(false);
    };
  }, [showResult]);

  const fetchAnimation = async () => {
    for (const animation of ANIMATION_LOADER_DATA) {
      const module = await animation.value();

      animationsData.current[animation.key] = module.default;
    }
  };

  const animationComplete = () => {
    setShowAnimation(false);

    const result = slotsResult?.reward?.value;

    if (
      result &&
      (result === "multiplier_2x" ||
        result === "multiplier_3x" ||
        result === "multiplier_5x")
    ) {
      // changeState({ hasMultiplayer: result });

      setIsLongPress(false);

      // navigate(`/${PolPickPages.EARN}`);

      return;
    }

    if (isLongPress) {
      onSpin();
    }
  };

  const handleRef = (ref: SlotCounterRef | null) => {
    counterRef.current = ref;
  };

  const onSpin = () => {
    if (userState.energy < 1) {
      openPopup({
        type: "out-of-energy",
      });

      return;
    }

    startPlaySound("slotReelStart");

    // changeState({ slotIsRun: true });

    void spin().then((data) => {
      counterRef.current?.startAnimation();

      if (data && data.reward) {
        trackEvent({
          header: "Slot",
          data: {
            ["Slot Game Reward"]: data.reward.name,
          },
        });
      }
    });
  };

  return (
    <div className={style.winPage}>
      <div className={style.container}>
        <WinHeader userBalance={userState.balance} />
      </div>

      <div className={style.slotsContainer}>
        <SlotMachine
          autopilotStatus={autopilotStatus}
          hasAutoPilotBadge={hasAutoPilotBadge}
          isLongPress={isLongPress}
          gameStarted={gameStarted}
          showResult={showResult}
          userInfo={userState}
          currentState={currentState}
          previousState={previousState}
          slotsResult={slotsResult}
          animationTime={animationTime.current}
          handlers={handlers}
          clime={autoPilotCollectReward}
          spin={onSpin}
          handleRef={handleRef}
        />
      </div>

      {showAnimation &&
        slotsResult?.reward &&
        animationsData.current[slotsResult.reward.value] !== undefined && (
          <div className={style.animations}>
            <div
              style={animationPosition.current.get(slotsResult.reward.value)}
              className={style.animationsContainer}
            >
              <SlotsAnimation
                animationData={animationsData.current[slotsResult.reward.value]}
                animationComplete={animationComplete}
              />
            </div>
          </div>
        )}
    </div>
  );
};

export const SpinPage = () => {
  const [loaderData, setLoaderData] = useState<SpinPageResolveComplete | null>(
    null
  );
  const [error, setError] = useState<null | string>(null);

  useEffect(() => {
    SpinResolve()
      .then((response) => {
        const [userInfo, autopilotStatus] = response;

        if (userInfo === null || autopilotStatus === null) {
          setError(
            "Earn page data ic not valid [SpinPage][userInfo, autopilotStatus]"
          );

          return;
        }

        setLoaderData({ userInfo, autopilotStatus });
      })
      .catch((error) => {
        setError(error);
      });
  }, []);

  return (
    <div className="polpickPage">
      {error !== null ? (
        <h3>{error}</h3>
      ) : loaderData !== null ? (
        <Spin {...loaderData} />
      ) : (
        <h3>Loading...</h3>
      )}
    </div>
  );
};
