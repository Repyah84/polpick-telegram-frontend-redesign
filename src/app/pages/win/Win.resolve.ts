import { storeAutopilotStatus } from "../../api/store/autopilot/status";
import { getUserInfo } from "../../api/users/info";
import { PolPickStoreAutoPilotStatus } from "../../types/store/auto-pilot-status";
import { PolPickUserInfo } from "../../types/user/user-info";

export type WinPageResolve = [
  PolPickUserInfo | null,
  PolPickStoreAutoPilotStatus | null
];

export interface WinPageResolveComplete {
  readonly userInfo: PolPickUserInfo;
  readonly autopilotStatus: PolPickStoreAutoPilotStatus;
}

export const WinResolve = (): Promise<WinPageResolve> =>
  Promise.all([getUserInfo(), storeAutopilotStatus()]);
