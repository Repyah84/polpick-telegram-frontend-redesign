import { useEffect } from "react";
import { PopupDailyRewardsData } from "../../widgets/popup-daily-reward/PopupDailyReward";
import { useRewards } from "../../hooks/rewards";
import { useAutopilot } from "../../hooks/autopilot";
import { usePopup } from "../../hooks/popup";
import { useSlots } from "../../hooks/slots";
import { useMetrics } from "../../hooks/metrics";

export const useSpinRoot = () => {
  const { trackEvent } = useMetrics({
    header: "Slot",
    data: {
      ["Slot"]: "View",
    },
  });

  const { openPopup } = usePopup();
  const { autopilotStatus, getAutopilotStatus } = useAutopilot();
  const { rewards } = useRewards();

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

  const onSpin = async () => {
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
    autopilotStatus,
    openPopup,
    onSpin,
    getAutopilotStatus,
  };
};
