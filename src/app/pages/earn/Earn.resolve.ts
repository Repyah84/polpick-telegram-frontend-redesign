import { questsData } from "../../api/quests/quests";
import { PolPickQuests } from "../../types/quest/quests";

export type QuestPageResolve = [PolPickQuests | null];

export const EarnResolve = (): Promise<QuestPageResolve> =>
  Promise.all([questsData()]);
