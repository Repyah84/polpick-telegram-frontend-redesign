import { PolPickQuest } from "./quest";
import { PolPickQuestType } from "./quest-type.enum";

export interface PolPickQuestInvite extends PolPickQuest {
  readonly type: PolPickQuestType.INVITATION;
}
