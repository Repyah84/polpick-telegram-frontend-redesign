//TODO move types when API is ready

import { createContext, Dispatch } from "react";
import { RewardItem } from "../../types/rewards/reward-item";

export interface UserSkin {
  readonly skinLevel: number;
  readonly level: number;
  readonly hasUpgrade: boolean;
  readonly progress: number;
  readonly maxLevelSkin: number;
  readonly maxLevel: number;
  readonly rewards: RewardItem[];
}

export interface Skin {
  readonly userSkin: UserSkin;
  readonly setUserSkin: Dispatch<React.SetStateAction<UserSkin>>;
}

//TODO move context when API is ready

export const SkinStateContext = createContext<Skin | null>(null);
