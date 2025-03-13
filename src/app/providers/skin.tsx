import { memo, ReactNode, useEffect, useState } from "react";
import { SkinContext } from "../contexts/skin";
import { Astronaut } from "../types/astronaut/astronaut";
import { getAstronaut } from "../api/astronaut/get-astronaut";

export const SkinContextProvider = memo(
  ({ children }: { children: ReactNode }) => {
    const [userSkin, setUserSkin] = useState<Astronaut | null>(null);

    useEffect(() => {
      void getAstronaut().then((astronaut) => {
        setUserSkin(astronaut);
      });
    }, []);

    return (
      <SkinContext.Provider value={{ userSkin, setUserSkin }}>
        {children}
      </SkinContext.Provider>
    );
  }
);
