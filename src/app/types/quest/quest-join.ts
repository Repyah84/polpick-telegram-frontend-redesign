import { PolPickQuest } from "./quest";
import { PolPickQuestType } from "./quest-type.enum";
import { PolPickQuestSocialMediaType } from "./social-media-type";

export interface PolPickQuestJoin extends PolPickQuest {
  readonly type: PolPickQuestType.JOIN;
  readonly externalLink: string;
  readonly socialMediaType?: PolPickQuestSocialMediaType | null;
}
