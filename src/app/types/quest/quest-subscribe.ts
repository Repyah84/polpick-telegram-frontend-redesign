import { PolPickQuest } from "./quest";
import { PolPickQuestType } from "./quest-type.enum";
import { PolPickQuestSocialMediaType } from "./social-media-type";

export interface PolPickQuestSubscribe extends PolPickQuest {
  readonly type: PolPickQuestType.SUBSCRIBE;
  readonly externalLink: string;
  readonly socialMediaType?: PolPickQuestSocialMediaType | null;
}
