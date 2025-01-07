import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { NavItemFriends } from "../../../../widgets/nav-item-friends/NavItemFriends";
import { NavItemLeaderboard } from "../../../../widgets/nav-item-leaderboard/NavItemLeaderboard";

import style from "./SpinHeader.module.scss";
import { NavItemBoosters } from "../../../../widgets/nav-item-boosters/NavItemBoosters";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {};

export const SpinHeader = ({ className, ...props }: Props) => {
  return (
    <div {...props} className={mergeClassNames(style.spinHeader, className)}>
      <div className={style.naItems}>
        <NavItemFriends />

        <NavItemBoosters />

        <NavItemLeaderboard />
      </div>
    </div>
  );
};
