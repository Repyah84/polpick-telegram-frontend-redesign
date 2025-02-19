//TODO move types when API is ready

import { createContext, Dispatch } from "react";

export interface UserSkinReward {
  readonly type: "meteor" | "coins" | "energy";
  readonly name: string;
  readonly value: number;
}

export interface UserSkin {
  readonly skinLevel: number;
  readonly level: number;
  readonly hasUpgrade: boolean;
  readonly progress: number;
  readonly maxLevelSkin: number;
  readonly maxLevel: number;
  readonly rewards: UserSkinReward[];
}

export interface Skin {
  readonly userSkin: UserSkin;
  readonly setUserSkin: Dispatch<React.SetStateAction<UserSkin>>;
}

export const SkinStateContext = createContext<Skin | null>(null);
