import { PolPickQuest } from "./quest";
import { PolPickQuestType } from "./quest-type.enum";

export interface PolPickQuestFarm extends PolPickQuest {
  readonly type: PolPickQuestType.FARM;
}
