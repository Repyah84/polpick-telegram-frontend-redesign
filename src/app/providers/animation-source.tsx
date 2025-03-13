import { memo, ReactNode, useEffect, useState } from "react";
import { SpineAnimationSourceContext } from "../contexts/animation-source";
import { SpineAnimationSourceData } from "../types/spine-animations/animation-source";
import { getAstronaut } from "../api/astronaut/get-astronaut";
import { SPINE_ANIMATION_SOURCE_CONFIG } from "../configs/spine-animations-source";
import { loader } from "../utils/loader";
import { getBtoaByFile, getBtoaByText } from "../utils/btoa";

export const AnimationContextSourceProvider = memo(
  ({ children }: { readonly children: ReactNode }) => {
    const [resource, setResource] = useState<SpineAnimationSourceData[]>([]);

    useEffect(() => {
      const controller = new AbortController();
      const signal = controller.signal;

      void loadSources(signal);

      return () => {
        controller.abort();
      };
    }, []);

    const loadSources = async (signal: AbortSignal) => {
      const info = await getAstronaut();

      if (info === null) {
        return;
      }

      const { level, maxLevel } = info;

      const currentLevelSource = await loadData(level, signal);

      setResource([currentLevelSource]);

      if (level >= maxLevel) {
        return;
      }

      const nextLevelSource = await loadData(level + 1, signal);

      setResource((state) => [...state, nextLevelSource]);
    };

    const loadData = async (
      level: number,
      signal: AbortSignal
    ): Promise<SpineAnimationSourceData> => {
      const config = SPINE_ANIMATION_SOURCE_CONFIG[level];

      const [skeleton, atlas, image] = await Promise.all([
        loader(config.skeleton, getBtoaByText, signal),
        loader(config.atlas, getBtoaByText, signal),
        loader(config.image, getBtoaByFile, signal),
      ]);

      return {
        level,
        source: {
          skeleton,
          atlas,
          image,
        },
        skeletonName: getNameByUrl(config.skeleton),
        atlasName: getNameByUrl(config.atlas),
        imageName: getNameByUrl(config.image),
      };
    };

    const getNameByUrl = (value: string): string => {
      const stringList = value.split("/");

      return stringList[stringList.length - 1];
    };

    return (
      <SpineAnimationSourceContext.Provider
        value={{
          resource,
          setResource,
        }}
      >
        {children}
      </SpineAnimationSourceContext.Provider>
    );
  }
);
