import { PolPickLeaderBoardUser } from "./user";

export interface PolPickLeaderBoardResponseData {
  readonly top100: PolPickLeaderBoardUser[];
  readonly me: PolPickLeaderBoardUser;
}
