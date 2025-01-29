import { PolPickQuest } from "./quest";
import { PolPickQuestType } from "./quest-type.enum";
import { PolPickQuestSocialMediaType } from "./social-media-type";

export interface PolPickQuestShare extends PolPickQuest {
  readonly type: PolPickQuestType.SHARE;
  readonly externalLink: string;
  readonly socialMediaType?: PolPickQuestSocialMediaType | null;
}
