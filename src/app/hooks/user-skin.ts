import { useContext, useEffect, useState } from "react";
import { SkinContext } from "../contexts/skin";
import { astronautCollectReward } from "../api/astronaut/post-astronaut-collect";
import { astronautUpgradeLevel } from "../api/astronaut/post-astronaut-upgrade";
import { Astronaut } from "../types/astronaut/astronaut";

export const useUserSkin = () => {
  const context = useContext(SkinContext);

  if (context === null) {
    throw new Error("Skin context is not provide");
  }

  const { userSkin, setUserSkin } = context;
  const [userSkinCash, setUserSkinCash] = useState<Astronaut | null>(null);

  useEffect(() => {
    if (userSkin !== null && userSkinCash === null) {
      setUserSkinCash(userSkin);
    }
  }, [userSkin, userSkinCash]);

  const astronautCollect = () =>
    astronautCollectReward().then((astronaut) => {
      hasUserSkin(astronaut, updateUserSkin, upgradeBufferUserSkin);

      return astronaut;
    });

  const astronautUpgrade = () =>
    astronautUpgradeLevel().then((astronaut) => {
      hasUserSkin(astronaut, updateUserSkin, upgradeBufferUserSkin);

      return astronaut;
    });

  const updateUserSkin = (value: Astronaut) => {
    setUserSkin(value);
  };

  const upgradeBufferUserSkin = (value: Astronaut) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { level, ...data } = value;

    setUserSkinCash((state) => {
      if (state === null) {
        return value;
      }

      return { ...state, ...data };
    });
  };

  const hasUserSkin = (
    value: Astronaut | null,
    ...fn: ((value: Astronaut) => void)[]
  ) => {
    if (value) {
      fn.forEach((fn) => fn(value));
    }
  };

  return {
    userSkin,
    userSkinCash,
    astronautCollect,
    astronautUpgrade,
    setUserSkin,
  };
};
