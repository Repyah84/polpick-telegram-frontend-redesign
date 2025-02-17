import { DetailedHTMLProps, HTMLAttributes } from "react";

import { mergeClassNames } from "../../../../libs/spinner/utils";
import { NavItemFriends } from "../../../../widgets/nav-item-friends/NavItemFriends";
import { NavItemLeaderboard } from "../../../../widgets/nav-item-leaderboard/NavItemLeaderboard";
import { NavItemBoosters } from "../../../../widgets/nav-item-boosters/NavItemBoosters";
import { BoosterWidget } from "../../../../widgets/booster/Booster";
import { getBoosterImage } from "../../../../widgets/booster/utils/GetBoosterImage";
import { usePopup } from "../../../../hooks/popup";
import { PopupAutopilotData } from "../../../../widgets/popup-autopilot/PopupAutopilot";
import { PopupType } from "../../../../contexts/popup";
import { PolPickStoreAutoPilotStatus } from "../../../../types/store/auto-pilot-status";

import style from "./SpinHeader.module.scss";
import { LuckySpinStatus } from "../../../../types/store/lucky-spin-status";
import { calculateAutopilotBoosterData } from "../../utils/calculateAutopilotBoosterData";
import { BoosterWidgetData } from "../../../../types/boosters/booster-widget-data";
import { calculateLuckySpinData } from "../../utils/calculateLuckySpinData";

type SpinHeaderProps = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly autopilotStatus: PolPickStoreAutoPilotStatus | null;
  readonly luckySpinStatus: LuckySpinStatus | null;
  readonly getAutopilotStatus: () => void;
  readonly getLuckySpinStatus: () => void;
};

export const SpinHeader = ({
  autopilotStatus,
  luckySpinStatus,
  getAutopilotStatus,
  getLuckySpinStatus,
  className,
  ...props
}: SpinHeaderProps) => {
  console.log("autopilotStatus", autopilotStatus);

  const autopilotData = calculateAutopilotBoosterData(autopilotStatus);
  const luckySpinData = calculateLuckySpinData(
    luckySpinStatus,
    getLuckySpinStatus
  );

  const BOOSTERS: BoosterWidgetData[] = [
    autopilotData.boosterData,
    {
      name: "Energy",
      type: "store-double-rewards",
      time: 600000,
      isVisible: true,
    },
    {
      name: "Multiplier X5",
      type: "bets-history",
      time: 600000,
      isVisible: true,
    },
    luckySpinData.boosterData,
  ];

  const { open } = usePopup([
    {
      type: "autopilot",
      data: {
        boosterTitle: "Autopilot",
        boosterDescription: `The bot is on and will continue to collect coins until you reach the limit. You can still tap and get rewards for this activity while it’s running.`,
        boosterRemark: `You can use the bot only three times per day. For the second run, first claim the rewards and then start the bot.`,
        ...autopilotData.popupData,
        getAutopilotStatus,
      } satisfies PopupAutopilotData,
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
    <div {...props} className={mergeClassNames(style.spinHeader, className)}>
      <div className={style.naItems}>
        <NavItemFriends />

        <NavItemBoosters />

        <NavItemLeaderboard />
      </div>

      <div className={style.boosters}>
        {BOOSTERS.map(
          ({ name, time, type, isVisible, timeOverHandler }) =>
            isVisible && (
              <BoosterWidget
                key={type}
                onClick={opPopupOpen(type)}
                boosterImage={<img {...getBoosterImage(type)} />}
                boosterName={name}
                boosterTime={time}
                timeOverHandler={timeOverHandler}
              />
            )
        )}
      </div>
    </div>
  );
};
