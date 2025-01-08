import { getUserInfo } from "../../api/users/info";
import { PolPickUserInfo } from "../../types/user/user-info";

export type ChestsPageResolve = [PolPickUserInfo | null];

export interface ChestsPageResolveComplete {
  readonly userInfo: PolPickUserInfo;
}

export const ChestsResolve = (): Promise<ChestsPageResolve> =>
  Promise.all([getUserInfo()]);
