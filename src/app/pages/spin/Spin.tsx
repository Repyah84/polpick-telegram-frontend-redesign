/* eslint-disable react-hooks/exhaustive-deps */
import { SlotMachine } from "./ui/slot-machine/SlotMachine";
// import { useNavigate } from "react-router-dom";
// import { PolPickPages } from "../../types/pages.enum";
import { useSlots } from "../../hooks/slots";
// import { SlotsAnimation } from "./ui/slot-machine/ui/animations/Animations";
// import { PolPickSlotValue } from "../../types/slot-machine/slot-value";
// import { PopupChestOpenData } from "../../widgets/popup-open-chest/PopupOpenChest";
// import { LOTTIE } from "./Lottie";
// import { useSound } from "../../hooks/sounds";
import { useMetrics } from "../../hooks/metrics";
import { usePopup } from "../../hooks/popup";
// import { SOUND_RESULT } from "./SoundsResult";
// import { ANIMATION_POSITION } from "./AnimationPosition";
import { SpinHeader } from "./ui/header/SpinHeader";
import { useAutopilot } from "../../hooks/autopilot";
import { useRewards } from "../../hooks/rewards";
import { useEffect } from "react";
import { PopupDailyRewardsData } from "../../widgets/popup-daily-reward/PopupDailyReward";

import style from "./Spin.module.scss";

export const SpinPage = () => {
  // const animationsData = useRef<Record<PolPickSlotValue, unknown>>(
  //   {} as Record<PolPickSlotValue, unknown>
  // );
  // const counterRef = useRef<SlotCounterRef | null>(null);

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
  } = useSlots();

  const { openPopup } = usePopup();
  const { autopilotStatus } = useAutopilot();
  const { rewards } = useRewards();

  // async function popupAction() {
  //   setTimeout(() => {
  //     open("chest-open-result");
  //   }, 300);
  // }

  // const [showAnimation, setShowAnimation] = useState(false);

  // const { handlers, isLongPress } = useLongPress(300);

  // const { startPlaySound } = useSound();

  useEffect(() => {
    if (rewards === null || rewards.isClaimed) {
      return;
    }

    openPopup({
      type: "daily-rewards",
      data: {
        rewards: rewards.rewards,
      } satisfies PopupDailyRewardsData,
    });
  }, [rewards]);

  // useEffect(() => {
  //   // setShowAnimation(showResult);

  //   // if (slotsResult) {
  //   //   changeState({ slotIsRun: !showResult });
  //   // }

  //   // if (slotsResult && !slotsResult.reward && isLongPress) {
  //   //   onSpin();
  //   // }

  //   // if (showResult && slotsResult && slotsResult.reward) {
  //   //   const result = SOUND_RESULT.get(slotsResult.reward.value);

  //   //   if (result) {
  //   //     startPlaySound(result);
  //   //   }
  //   // }

  //   return () => {
  //     // changeState({ slotIsRun: false });
  //     // setShowAnimation(false);
  //   };
  // }, [showResult]);

  // const fetchAnimation = async () => {
  //   for (const animation of LOTTIE) {
  //     const module = await animation.value();

  //     animationsData.current[animation.key] = module.default;
  //   }
  // };

  // const animationComplete = () => {
  //   setShowAnimation(false);

  //   const result = slotsResult?.reward?.value;

  //   if (
  //     result &&
  //     (result === "multiplier_2x" ||
  //       result === "multiplier_3x" ||
  //       result === "multiplier_5x")
  //   ) {
  //     // changeState({ hasMultiplayer: result });

  //     setIsLongPress(false);

  //     // navigate(`/${PolPickPages.EARN}`);

  //     return;
  //   }

  //   if (isLongPress) {
  //     onSpin();
  //   }
  // };

  const onSpin = async () => {
    if (userState !== null && userState.energy < 1) {
      openPopup({
        type: "out-of-energy",
      });

      return null;
    }

    // changeState({ slotIsRun: true });

    const data = await spin();

    if (data !== null && data.reward !== null) {
      trackEvent({
        header: "Slot",
        data: {
          ["Slot Game Reward"]: data.reward.name,
        },
      });
    }

    return data;
  };

  return (
    <div className={style.spinPage}>
      <div className={style.container}>
        <SpinHeader autopilotStatus={autopilotStatus} />
      </div>

      <div className={style.spinContainer}>
        <SlotMachine
          gameStarted={gameStarted}
          showResult={showResult}
          userInfo={userState}
          currentState={currentState}
          previousState={previousState}
          slotsResult={slotsResult}
          animationTime={animationTime.current}
          spin={onSpin}
        />
      </div>

      {/* {showAnimation &&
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
        )} */}
    </div>
  );
};

// export const SpinPage = () => {
//   const [loaderData, setLoaderData] = useState<SpinPageResolve>([null]);
//   const [error, setError] = useState<null | string>(null);

//   useEffect(() => {
//     SpinResolve()
//       .then((response) => {
//         const [autopilotStatus] = response;

//         if (autopilotStatus === null) {
//           setError(
//             "Earn page data ic not valid [SpinPage][userInfo, autopilotStatus]"
//           );
//         }

//         setLoaderData(response);
//       })
//       .catch((error) => {
//         setError(error);
//       });
//   }, []);

//   return (
//     <div className="__polpick-page__">
//       <Spin data={loaderData} />

//       {error && <div className={style.error}>{error}</div>}
//     </div>
//   );
// };
