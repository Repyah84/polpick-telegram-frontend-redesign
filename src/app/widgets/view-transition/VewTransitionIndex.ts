import { PolPickPages } from "../../types/pages.enum";

export const VIEW_TRANSITION_INDX: Map<string, number> = new Map([
  [`/${PolPickPages.CHESTS}`, 0],
  [`/${PolPickPages.EARN}`, 1],
  [`/${PolPickPages.PREDICT}`, 2],
  [PolPickPages.SPIN, 3],
  [`/${PolPickPages.BUILD}`, 4],
  [`/${PolPickPages.STORE}`, 5],
  [`/${PolPickPages.LEADERBOARD}`, 6],
]);
