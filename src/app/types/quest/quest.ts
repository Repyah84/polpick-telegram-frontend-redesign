import { QuestStatus } from "./quest-status.enum";

export interface PolPickQuest {
  readonly id: number;
  readonly text: number;
  readonly reward: number;
  readonly progressRequired: number;
  readonly currentProgress: number;
  readonly status: QuestStatus;
  readonly isRewardClaimed: boolean;
  readonly completedAt: string;
  readonly startedAt: number | null;
  readonly errorMessage: string | null;
}
