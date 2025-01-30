import { memo, ReactNode, useEffect, useRef } from "react";
import { useUserInfo } from "../hooks/user-info";
import { PolpickMeteorInfo } from "../types/meteor-info";

export const MeteorCounter = memo(({ children }: { children: ReactNode }) => {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { userData, updateUserData } = useUserInfo();

  useEffect(() => {
    if (userData === null) {
      return;
    }

    timerStart();

    return () => {
      clearTimer();
    };
  }, [userData]);

  const timerStart = () => {
    clearTimer();

    timer.current = setTimeout(() => {
      if (userData === null) {
        return;
      }

      const meteorInfo: PolpickMeteorInfo = userData?.meteorInfo ?? {
        lastMinedDate: 1,
        miningSpeedPerHour: 0.004,
        miningSpeedPerSecond: 0.004 / 60 / 60,
        totalMeteors: 0,
      };

      const { totalMeteors, miningSpeedPerSecond } = meteorInfo;

      updateUserData({
        meteorInfo: {
          ...meteorInfo,
          totalMeteors: totalMeteors + miningSpeedPerSecond,
        },
      });
    }, 1000);
  };

  const clearTimer = () => {
    if (timer.current === null) {
      return;
    }

    clearTimeout(timer.current);

    timer.current = null;
  };

  return children;
});
