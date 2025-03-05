import { memo, ReactNode, useEffect, useState } from "react";

import { BuildContext } from "./build";

import { getAstronaut } from "../api/astronaut/get-astronaut";

import { Astronaut } from "../types/astronaut/astronaut";

export const SkinContext = memo(({ children }: { children: ReactNode }) => {
  const [userSkin, setUserSkin] = useState<Astronaut | null>(null);

  return (
    <BuildContext.Provider value={{ userSkin, setUserSkin }}>
      {children}
    </BuildContext.Provider>
  );
});
