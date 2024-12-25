import { PolPickQuestFarm } from "./quest-farm";
import { PolPickQuestFollow } from "./quest-follow";
import { PolPickQuestInvite } from "./quest-invite";
import { PolPickQuestJoin } from "./quest-join";
import { PolPickQuestShare } from "./quest-share";
import { PolPickQuestSubscribe } from "./quest-subscribe";

export type PolPickQuestData =
  | PolPickQuestFarm
  | PolPickQuestInvite
  | PolPickQuestShare
  | PolPickQuestFollow
  | PolPickQuestJoin
  | PolPickQuestSubscribe;
