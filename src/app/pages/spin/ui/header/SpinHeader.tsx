import { DetailedHTMLProps, HTMLAttributes, memo } from "react";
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

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly autopilotStatus: PolPickStoreAutoPilotStatus | null;
};

interface Booster {
  readonly name: string;
  readonly type: PopupType;
  readonly time: number;
}

const BOOSTERS: Booster[] = [
  {
    name: "Rocket",
    type: "autopilot",
    time: 600000,
  },
  {
    name: "Energy",
    type: "store-double-rewards",
    time: 600000,
  },
  {
    name: "Multiplier X5",
    type: "bets-history",
    time: 600000,
  },
];

export const SpinHeader = memo(
  ({ autopilotStatus, className, ...props }: Props) => {
    console.log(autopilotStatus);

    const { open } = usePopup([
      {
        type: "autopilot",
        data: {
          boosterTitle: "Autopilot",
          boosterDescription: `The bot is on and will continue to collect coins until you reach the limit. You can still tap and get rewards for this activity while it’s running.`,
          boosterRemark: `You can use the bot only three times per day. For the second run, first claim the rewards and then start the bot.`,
          boosterTimer: 600000,
          currentValue: 800,
          maxValue: 1000,
        } satisfies PopupAutopilotData,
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
          {BOOSTERS.map(({ name, time, type }) => (
            <BoosterWidget
              key={type}
              onClick={opPopupOpen(type)}
              boosterImage={<img {...getBoosterImage(type)} />}
              boosterName={name}
              boosterTime={time}
            />
          ))}
        </div>
      </div>
    );
  }
);
