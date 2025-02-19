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

    let data: Partial<UserSkin> = {
      skinLevel: skinLevel + 1,
      progress: 0,
    };

    if (maxLevelSkin === skinLevel) {
      data = {
        ...data,
        hasUpgrade: true,
        rewards: [
          {
            name: "Meteor",
            type: "meteor",
            value: 2,
          },
          {
            name: "Coins",
            type: "coins",
            value: 500,
          },
          {
            name: "Energy",
            type: "energy",
            value: 10,
          },
        ],
      };
    }

    updateUserSkin(data);
  };

  const updateLevel = () => {
    const currentLevel = userSkin.level;

    updateUserSkin({ level: currentLevel + 1 });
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
