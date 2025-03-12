import { SpinAnimationResource } from "../types/spine-animations/animation-effects-resource";

export const SPINE_ANIMATION_SOURCE_CONFIG: Record<
  number,
  SpinAnimationResource
> = {
  1: {
    skeleton: "/spine/level-1/LuckyRocket_Character_Astronaut.json",
    atlas: "/spine/level-1/LuckyRocket_Character_Astronaut.atlas.txt",
    image: "/spine/level-1/LuckyRocket_Character_Astronaut.png",
  },
  2: {
    skeleton: "/spine/level-2/LuckyRocket_Character_Cat.json",
    atlas: "/spine/level-2/LuckyRocket_Character_Cat.atlas.txt",
    image: "/spine/level-2/LuckyRocket_Character_Cat.png",
  },
};
