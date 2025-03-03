import { useEffect } from "react";
import { PopupDailyRewardsData } from "../../widgets/popup-daily-reward/PopupDailyReward";
import { useRewards } from "../../hooks/rewards";
import { usePopup } from "../../hooks/popup";
import { useSlots } from "../../hooks/slots";
import { useMetrics } from "../../hooks/metrics";
import { useUser } from "../../hooks/user";

export const useSpinRoot = () => {
  const { trackEvent } = useMetrics({
    header: "Slot",
    data: {
      ["Slot"]: "View",
    },
  });

  const { popup, openPopup } = usePopup();
  const { rewards } = useRewards();
  const { user } = useUser();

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

  useEffect(() => {
    if (
      user === null ||
      !user.isTutorialCompleted ||
      rewards === null ||
      rewards.isClaimed
    ) {
      return;
    }

    openPopup({
      type: "daily-rewards",
      data: {
        rewards: rewards.rewards,
      } satisfies PopupDailyRewardsData,
    });
  }, [rewards, user]);

  const onSpin = async () => {
    if (popup !== null && popup.type !== null) {
      return null;
    }

    if (userState !== null && userState.energy < 1) {
      openPopup({
        type: "out-of-energy",
      });

      return null;
    }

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

  return {
    userState,
    slotsResult,
    currentState,
    previousState,
    showResult,
    gameStarted,
    animationTime,
    openPopup,
    onSpin,
  };
};
