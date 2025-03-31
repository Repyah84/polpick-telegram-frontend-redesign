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

import style from "./SpinHeader.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;
export const SpinHeader = ({ className, ...props }: Props) => {
  const { autoPilotCollectReward } = useStore();
  const { luckySpinStatus, getLuckySpinStatus } = useLuckySpin();
  const { autopilotStatus, getAutopilotStatus } = useAutopilot();

  const autopilotData = useMemo(
    () => calculateAutopilotBoosterData(autopilotStatus, getAutopilotStatus),
    [autopilotStatus]
  );

  const luckySpinData = useMemo(
    () => calculateLuckySpinData(luckySpinStatus, getLuckySpinStatus),
    [luckySpinStatus]
  );

  const boosters = useMemo(
    () => [autopilotData.boosterData, luckySpinData.boosterData],
    [autopilotData, luckySpinData]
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
        boosterDescription: `The bot is on and will continue to collect coins until you reach the limit. You can still tap and get rewards for this activity while it’s running.`,
        boosterRemark: `You can use the bot only three times per day. For the second run, first claim the rewards and then start the bot.`,
        ...autopilotData.popupData,
      } satisfies PopupAutopilotData,
      action: autoPilotPopupAction,
    },
    {
      type: "lucky-spin",
      data: {
        boosterTitle: "Lucky Spins",
        boosterDescription:
          "Lorem ipsum dolor sit amet consectetur. Etiam sem nisi augue vestibulum tempor convallis curabitur aliquam gravida.",
        boosterRemark:
          "Lorem ipsum dolor sit amet consectetur. Etiam sem nisi augue vestibulum tempor convallis curabitur aliquam gravida.",
        ...luckySpinData.popupData,
      },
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
