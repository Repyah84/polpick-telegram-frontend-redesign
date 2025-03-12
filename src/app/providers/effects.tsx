import { memo, ReactNode, useEffect, useState } from "react";
import { SpinAnimationResource } from "../types/spine-animations/animation-effects-resource";
import { EffectsContext } from "../contexts/effects";
import { getBtoaByText, getBtoaByFile } from "../utils/btoa";
import { loader } from "../utils/loader";

export const EffectsContextProvider = memo(
  ({ children }: { readonly children: ReactNode }) => {
    const [resource, setResource] = useState<SpinAnimationResource | null>(
      null
    );

    useEffect(() => {
      const controller = new AbortController();
      const signal = controller.signal;

      void Promise.all([
        loader("/spine/LuckyRocket_effects.json", getBtoaByText, signal),
        loader("/spine/LuckyRocket_effects.atlas.txt", getBtoaByText, signal),
        loader("/spine/LuckyRocket_effects.png", getBtoaByFile, signal),
      ]).then(([skeleton, atlas, image]) => {
        setResource({
          skeleton,
          atlas,
          image,
        });
      });

      return () => {
        controller.abort();
      };
    }, []);

    return (
      <EffectsContext.Provider value={{ resource, setResource }}>
        {children}
      </EffectsContext.Provider>
    );
  }
);
