import { PolPickQuestData } from "../../../types/quest/quest-data";
import { PolPickQuestType } from "../../../types/quest/quest-type.enum";

export const questTitle = (quest: PolPickQuestData): string => {
  switch (quest.type) {
    case PolPickQuestType.FOLLOW:
      return "Follow";

    case PolPickQuestType.SUBSCRIBE:
      return "Subscribe";

    case PolPickQuestType.JOIN:
      return "Join";

    default:
      return "Share";
  }
};
