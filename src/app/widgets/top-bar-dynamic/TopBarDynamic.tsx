import { DetailedHTMLProps, HTMLAttributes, memo, useMemo } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { useLocation } from "react-router-dom";
import { TopBarWidget } from "../top-bar/TopBar";
import { MeteorWidget } from "../top-bar/ui/meteor/Meteor";
import { USDT } from "../top-bar/ui/usdt/USDT";
import { useUserInfo } from "../../hooks/user-info";
import { RocketWidget } from "../top-bar/ui/rocket/Rocket";
import { Energy } from "../top-bar/ui/energy/Energy";

import style from "./TopBarDynamic.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const TopBarDynamic = memo(({ className, ...props }: Props) => {
  const { pathname } = useLocation();

  const { userData } = useUserInfo();

  const prefix = useMemo(() => {
    if (
      pathname.includes("chest") ||
      pathname.includes("leaderboard") ||
      pathname === "/predict" ||
      pathname === "/wallet"
    ) {
      return (
        <MeteorWidget
          className={style.topBarItem}
          currencyAmount={userData?.meteorInfo?.totalMeteors ?? 0}
          currencyPerHour={userData?.meteorInfo?.miningSpeedPerHour ?? 0}
        />
      );
    }

    return (
      <RocketWidget
        className={mergeClassNames(style.rocket, style.topBarItem)}
        currencyAmount={userData?.balance ?? 0}
      />
    );
  }, [pathname, userData]);

  const postFix = useMemo(() => {
    if (pathname.includes("chest") || pathname === "/wallet") {
      return <USDT className={style.topBarItem} value={0} />;
    }

    if (pathname === "/predict") {
      return (
        <RocketWidget
          className={style.topBarItem}
          currencyAmount={userData?.balance ?? 0}
        />
      );
    }

    return (
      <Energy
        className={style.topBarItem}
        currentEnergy={userData?.energy ?? 0}
        maxEnergy={userData?.maxEnergy ?? 0}
        time={userData?.energyRefillTime ?? 0}
      />
    );
  }, [pathname, userData]);

  return (
    <div className={mergeClassNames(style.topBarDynamic, className)} {...props}>
      <TopBarWidget
        className={style.header}
        topBarPrefix={prefix}
        topBarPostFix={postFix}
      />
    </div>
  );
});
