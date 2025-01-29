import { PolPickQuest } from "./quest";
import { PolPickQuestType } from "./quest-type.enum";
import { PolPickQuestSocialMediaType } from "./social-media-type";

export interface PolPickQuestFollow extends PolPickQuest {
  readonly type: PolPickQuestType.FOLLOW;
  readonly externalLink: string;
  readonly socialMediaType?: PolPickQuestSocialMediaType | null;
}
