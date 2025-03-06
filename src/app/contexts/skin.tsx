import { memo, ReactNode, useState } from "react";

import { BuildContext } from "./build";

import { Astronaut } from "../types/astronaut/astronaut";

export const SkinContext = memo(({ children }: { children: ReactNode }) => {
  const [userSkin, setUserSkin] = useState<Astronaut | null>(null);

  return (
    <BuildContext.Provider value={{ userSkin, setUserSkin }}>
      {children}
    </BuildContext.Provider>
  );
});
