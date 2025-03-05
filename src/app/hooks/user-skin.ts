import { useContext } from "react";

import { BuildContext } from "../contexts/build";

import { astronautCollectReward } from "../api/astronaut/post-astronaut-collect";
import { astronautUpgradeLevel } from "../api/astronaut/post-astronaut-upgrade";

export const useUserSkin = () => {
  const context = useContext(BuildContext);

  if (context === null) {
    throw new Error("Skin context is not provide");
  }

  const { userSkin, setUserSkin } = context;

  const astronautCollect = () =>
    astronautCollectReward().then((astronaut) => {
      if (astronaut) {
        setUserSkin(astronaut);
      }
    });

  const astronautUpgrade = () =>
    astronautUpgradeLevel().then((astronaut) => {
      if (astronaut) {
        setUserSkin(astronaut);
      }
    });

  return {
    userSkin,
    astronautCollect,
    astronautUpgrade,
    setUserSkin,
  };
};
