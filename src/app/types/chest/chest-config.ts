import { ChestType } from "./chest-type";
import { SingleChestReward } from "./chest-rewards";

interface ChestSectionReward {
  rangeFrom: number;
  rangeTo: number;
  rewardType: SingleChestReward;
}

interface ChestSection {
  probability: number;
  title: string;
  openUrl: string;
  rewardUrl: string;
  rewards: ChestSectionReward[];
}

export interface ChestConfig {
  id: number;
  name: string;
  type: ChestType;
  price: number;
  imageUrl: string;
  sections: ChestSection[];
}
