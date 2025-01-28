/* eslint-disable react-hooks/exhaustive-deps */
import { SlotMachine } from "./ui/slot-machine/SlotMachine";
// import { useNavigate } from "react-router-dom";
// import { PolPickPages } from "../../types/pages.enum";
import { useSlots } from "../../hooks/slots";
import { SlotsAnimation } from "./ui/slot-machine/ui/animations/Animations";
import { useEffect, useRef, useState } from "react";
import { PolPickSlotValue } from "../../types/slot-machine/slot-value";
import { SpinPageResolve, SpinResolve } from "./Spin.resolve";
import { useLongPress } from "../../hooks/long-press";
import { SlotCounterRef } from "../../libs/spinner/types/common";
// import { LOTTIE } from "./Lottie";
import { useSound } from "../../hooks/sounds";
import { useMetrics } from "../../hooks/metrics";
import { usePopup } from "../../hooks/popup";
import { SOUND_RESULT } from "./SoundsResult";
import { ANIMATION_POSITION } from "./AnimationPosition";
import { SpinHeader } from "./ui/header/SpinHeader";

import style from "./Spin.module.scss";
import { useRewards } from "../../hooks/rewards";
import { PopupDailyRewardsData } from "../../widgets/popup-daily-reward/PopupDailyReward";

export const Spin = ({
  data: [userInfo, autopilotStatus],
}: {
  data: SpinPageResolve;
}) => {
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

  const { rewards } = useRewards();

  useEffect(() => {
    if (rewards === null) {
      return;
    }

    openPopup({
      type: "daily-rewards",
      data: {
        rewards: rewards.dailyRewards,
      } satisfies PopupDailyRewardsData,
    });
  }, [rewards]);

  useEffect(() => {
    setShowAnimation(showResult);

    // if (slotsResult) {
    //   changeState({ slotIsRun: !showResult });
    // }

    if (slotsResult && !slotsResult.reward && isLongPress) {
      onSpin();
    }

    if (showResult && slotsResult && slotsResult.reward) {
      const result = SOUND_RESULT.get(slotsResult.reward.value);

      if (result) {
        startPlaySound(result);
      }
    }

    return () => {
      // changeState({ slotIsRun: false });

      setShowAnimation(false);
    };
  }, [showResult]);

  // const fetchAnimation = async () => {
  //   for (const animation of LOTTIE) {
  //     const module = await animation.value();

  //     animationsData.current[animation.key] = module.default;
  //   }
  // };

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
    if (userState !== null && userState.energy < 1) {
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
    <div className={style.spinPage}>
      <div className={style.container}>
        <SpinHeader autopilotStatus={autopilotStatus} />
      </div>

      <div className={style.spinContainer}>
        <SlotMachine
          isLongPress={isLongPress}
          gameStarted={gameStarted}
          showResult={showResult}
          userInfo={userState}
          currentState={currentState}
          previousState={previousState}
          slotsResult={slotsResult}
          animationTime={animationTime.current}
          handlers={handlers}
          spin={onSpin}
          handleRef={handleRef}
        />
      </div>

      {showAnimation &&
        slotsResult?.reward &&
        animationsData.current[slotsResult.reward.value] !== undefined && (
          <div className={style.animations}>
            <div
              style={ANIMATION_POSITION.get(slotsResult.reward.value)}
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
  const [loaderData, setLoaderData] = useState<SpinPageResolve>([null, null]);
  const [error, setError] = useState<null | string>(null);

  useEffect(() => {
    SpinResolve()
      .then((response) => {
        const [userInfo, autopilotStatus] = response;

        if (userInfo === null || autopilotStatus === null) {
          setError(
            "Earn page data ic not valid [SpinPage][userInfo, autopilotStatus]"
          );
        }

        setLoaderData(response);
      })
      .catch((error) => {
        setError(error);
      });
  }, []);

  return (
    <div className="__polpick-page__">
      <Spin data={loaderData} />

      {error && <div className={style.error}>{error}</div>}
    </div>
  );
};
