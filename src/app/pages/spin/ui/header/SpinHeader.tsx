import { DetailedHTMLProps, HTMLAttributes, useMemo } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { NavItemFriends } from "../../../../widgets/nav-item-friends/NavItemFriends";
import { NavItemLeaderboard } from "../../../../widgets/nav-item-leaderboard/NavItemLeaderboard";
import { NavItemBoosters } from "../../../../widgets/nav-item-boosters/NavItemBoosters";
import { BoosterWidget } from "../../../../widgets/booster/Booster";
import { getBoosterImage } from "../../../../widgets/booster/utils/GetBoosterImage";
import { usePopup } from "../../../../hooks/popup";
import { PopupAutopilotData } from "../../../../widgets/popup-autopilot/PopupAutopilot";
import { PopupType } from "../../../../contexts/popup";
import { calculateAutopilotBoosterData } from "../../utils/calculateAutopilotBoosterData";
import { calculateLuckySpinData } from "../../utils/calculateLuckySpinData";
import { useAutopilot } from "../../../../hooks/autopilot";
import { useLuckySpin } from "../../../../hooks/lucky-spin";
import { useStore } from "../../../../hooks/store";
import { LuckySpinData } from "../../../../widgets/lucky-spin/PopupLuckySpin";

import style from "./SpinHeader.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const SpinHeader = ({ className, ...props }: Props) => {
  const { autoPilotCollectReward } = useStore();
  const { luckySpinStatus, getLuckySpinStatus } = useLuckySpin();
  const { autopilotStatus, getAutopilotStatus } = useAutopilot();

  const autopilotData = () =>
    calculateAutopilotBoosterData(autopilotStatus, getAutopilotStatus);

  const luckySpinData = () =>
    calculateLuckySpinData(luckySpinStatus, getLuckySpinStatus);

  const boosters = useMemo(
    () => [autopilotData().boosterData, luckySpinData().boosterData],
    [autopilotStatus, luckySpinStatus]
  );

  const autoPilotPopupAction = async () => {
    await autoPilotCollectReward();

    getAutopilotStatus();
  };

  const { open } = usePopup([
    {
      type: "autopilot",
      data: {
        boosterTitle: "Autopilot",
        boosterDescription: `The bot will stay active and collect coins until the limit is reached. You can still tap and earn rewards while it’s running.`,
        boosterRemark: `You can activate Autopilot up to three times a day. Before starting a new run, make sure to collect your rewards.`,
        ...autopilotData().popupData,
      } satisfies PopupAutopilotData,
      action: autoPilotPopupAction,
    },
    {
      type: "lucky-spin",
      data: {
        boosterTitle: "Lucky Spin",
        boosterDescription:
          "Activate LuckySpins to boost your chances of winning rare slot rewards. Spin smart before the timer runs out!",
        boosterRemark: `LuckySpins is now active and giving you a limited-time boost in luck. For the next few minutes, your chances of hitting rare slot rewards are significantly higher. Spin wisely, time your moves, and make every pull count. This is your moment to win big so don’t let it slip through your fingers.`,
        ...luckySpinData().popupData,
      } satisfies LuckySpinData,
    },
  ]);

  const opPopupOpen = (value: PopupType) => () => {
    open(value);
  };

  return (
    <div className={mergeClassNames(style.spinHeader, className)} {...props}>
      <div className={style.naItems}>
        <NavItemFriends />

        <NavItemBoosters />

        <NavItemLeaderboard />
      </div>

      <div className={style.boosters}>
        {boosters
          .filter((b) => b.isVisible)
          .map(({ name, time, type, timeOverHandler }) => (
            <BoosterWidget
              key={type}
              onClick={opPopupOpen(type)}
              boosterImage={<img {...getBoosterImage(type)} />}
              boosterName={name}
              boosterTime={time}
              timeOverHandler={timeOverHandler}
            />
          ))}
      </div>
    </div>
  );
};
