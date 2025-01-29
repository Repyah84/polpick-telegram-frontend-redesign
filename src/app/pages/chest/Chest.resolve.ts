import { getUserInfo } from "../../api/users/info";
import { PolPickUserInfo } from "../../types/user/user-info";

export type ChestPageResolve = [PolPickUserInfo | null];

export const ChestResolve = (): Promise<ChestPageResolve> =>
  Promise.all([getUserInfo()]);
