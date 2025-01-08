import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { NavItemFriends } from "../../../../widgets/nav-item-friends/NavItemFriends";
import { NavItemLeaderboard } from "../../../../widgets/nav-item-leaderboard/NavItemLeaderboard";
import { NavItemBoosters } from "../../../../widgets/nav-item-boosters/NavItemBoosters";
import { BoosterWidget } from "../../../../widgets/booster/Booster";

import { getBoosterImage } from "../../../../widgets/booster/utils/GetBoosterImage";

import style from "./SpinHeader.module.scss";
import { usePopup } from "../../../../hooks/popup";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {};

interface Booster {
  readonly name: string;
  readonly type: string;
  readonly time: number;
}

const BOOSTERS: Booster[] = [
  {
    name: "Rocket",
    type: "rocket",
    time: 600000,
  },
  {
    name: "Energy",
    type: "energy",
    time: 600000,
  },
  {
    name: "Multiplier X5",
    type: "multiplier_x5",
    time: 600000,
  },
];

export const SpinHeader = ({ className, ...props }: Props) => {
  const { openPopup } = usePopup();

  const opPopupOpen = () => {
    console.log("open");

    openPopup({
      type: "booster",
    });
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
            onClick={opPopupOpen}
            boosterImage={<img {...getBoosterImage(type)} />}
            boosterName={name}
            boosterTime={time}
          />
        ))}
      </div>
    </div>
  );
};
