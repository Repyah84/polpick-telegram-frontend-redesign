import { memo, ReactNode, useState } from "react";
import { UserSkin, SkinStateContext } from "../pages/build/Build.context";

export const SkinContext = memo(({ children }: { children: ReactNode }) => {
  const [userSkin, setUserSkin] = useState<UserSkin>({
    hasUpgrade: false,
    level: 1,
    progress: 50,
    skinLevel: 1,
    maxLevel: 2,
    maxLevelSkin: 7,
    rewards: [],
  });

  return (
    <SkinStateContext.Provider value={{ userSkin, setUserSkin }}>
      {children}
    </SkinStateContext.Provider>
  );
});
