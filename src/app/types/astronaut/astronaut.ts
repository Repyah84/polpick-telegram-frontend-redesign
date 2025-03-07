import { PolPickRewardType } from "../rewards/reward-type";

export interface LevelReward {
  readonly id: number;
  readonly name: string;
  readonly count: number;
  readonly value: PolPickRewardType;
}

export interface NextStepInfo {
  readonly id: number;
  readonly newItemName: string;
  readonly upgradePrice: number;
  readonly additionalMeteorClaim: number;
}

export interface Astronaut {
  readonly level: number;
  readonly maxLevel: number;
  readonly progress: number;
  readonly skinLevel: number;
  readonly hasUpgrade: boolean;
  readonly maxLevelSkin: number;
  readonly nextStepInfo: NextStepInfo | null;
  readonly levelRewards: LevelReward[];
}
