import { storeAutopilotStatus } from "../../api/store/autopilot/status";
import { getUserInfo } from "../../api/users/info";
import { PolPickStoreAutoPilotStatus } from "../../types/store/auto-pilot-status";
import { PolPickUserInfo } from "../../types/user/user-info";

export type SpinPageResolve = [
  PolPickUserInfo | null,
  PolPickStoreAutoPilotStatus | null
];

export const SpinResolve = (): Promise<SpinPageResolve> =>
  Promise.all([getUserInfo(), storeAutopilotStatus()]);
