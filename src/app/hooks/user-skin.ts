import { useContext, useEffect, useState } from "react";
import { BuildContext } from "../contexts/build";
import { astronautCollectReward } from "../api/astronaut/post-astronaut-collect";
import { astronautUpgradeLevel } from "../api/astronaut/post-astronaut-upgrade";
import { Astronaut } from "../types/astronaut/astronaut";

export const useUserSkin = () => {
  const context = useContext(BuildContext);

  if (context === null) {
    throw new Error("Skin context is not provide");
  }

  const { userSkin, setUserSkin } = context;
  const [bufferUserSkin, setBufferUserSkin] = useState<Astronaut | null>(null);

  useEffect(() => {
    if (userSkin !== null && bufferUserSkin === null) {
      setBufferUserSkin(userSkin);
    }
  }, [userSkin, bufferUserSkin]);

  const astronautCollect = () =>
    astronautCollectReward().then((astronaut) => {
      hasUserSkin(astronaut, updateUserSkin, upgradeBufferUserSkin);
    });

  const astronautUpgrade = () =>
    astronautUpgradeLevel().then((astronaut) => {
      hasUserSkin(astronaut, updateUserSkin, upgradeBufferUserSkin);
    });

  const updateUserSkin = (value: Astronaut) => {
    setUserSkin(value);
  };

  const upgradeBufferUserSkin = (value: Astronaut) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { level, ...data } = value;

    console.log("upgradeBufferUserSkin", value);

    setBufferUserSkin((state) => {
      if (state === null) {
        return value;
      }

      return { ...state, ...data };
    });
  };

  const mergeStates = () => {
    setBufferUserSkin(userSkin);
  };

  const hasUserSkin = (
    value: Astronaut | null,
    ...fn: ((value: Astronaut) => void)[]
  ) => {
    console.log("fn", fn, "value", value);

    if (value) {
      fn.forEach((fn) => fn(value));
    }
  };

  return {
    bufferUserSkin,
    astronautCollect,
    astronautUpgrade,
    setUserSkin,
    mergeStates,
  };
};
