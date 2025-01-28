import { PolPickQuestData } from "./quest-data";

export interface PolPickQuests {
  readonly total: number;
  readonly items: PolPickQuestData[];
}

export interface PolPickQuestReset {
  readonly success: boolean | null;
}
