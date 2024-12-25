import { PolPickUserInfo } from "../user/user-info";
import { PolPickWsEvenType } from "./event.enum";

export interface PolPickWsUserEvent {
  readonly event: PolPickWsEvenType.USER_STATE;
  readonly data: PolPickUserInfo;
}
