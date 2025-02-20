import { useContext } from "react";
import { SkinStateContext, UserSkin } from "../pages/build/Build.context";

export const useUserSkin = () => {
  const context = useContext(SkinStateContext);

  if (context === null) {
    throw new Error("Skin context is not provide");
  }

  const { userSkin, setUserSkin } = context;

  const updateUserSkin = (value: Partial<UserSkin>) => {
    setUserSkin((state) => ({ ...state, ...value }));
  };

  const updateSkinLevel = () => {
    const { skinLevel, maxLevelSkin } = userSkin;

    let currentSkinLevel = skinLevel + 1;

    if (currentSkinLevel > maxLevelSkin) {
      currentSkinLevel = maxLevelSkin;
    }

    let data: Partial<UserSkin> = {
      skinLevel: currentSkinLevel,
      progress: 0,
    };

    if (maxLevelSkin === currentSkinLevel) {
      data = {
        ...data,
        hasUpgrade: true,
        rewards: [
          {
            name: "Meteor",
            value: "meteor",
            count: 2,
          },
          {
            name: "Coins",
            value: "coins",
            count: 500,
          },
          {
            name: "Energy",
            value: "energy",
            count: 10,
          },
        ],
      };
    }

    updateUserSkin(data);
  };

  const updateLevel = () => {
    const { level, maxLevel } = userSkin;

    let currentLevel = level + 1;

    if (currentLevel > maxLevel) {
      currentLevel = maxLevel;
    }

    updateUserSkin({ level: currentLevel, skinLevel: 1 });
  };

  const collectReward = () => {
    updateUserSkin({ hasUpgrade: false, rewards: [] });
  };

  return {
    userSkin,
    updateSkinLevel,
    updateLevel,
    collectReward,
    updateUserSkin,
  };
};
