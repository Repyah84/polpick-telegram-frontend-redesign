import { PolPickLeaderBoard } from "../leader-boards/reward";
import { PolPickUser } from "../user/user";

export interface PolPickLeaderBoardPopupData {
  readonly rewards: PolPickLeaderBoard[];
  readonly userInfo: PolPickUser;
  readonly rank: number;
}
