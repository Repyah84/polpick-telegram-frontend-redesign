import { GameActionTime } from "../game-type";
import { PolPickWsEvenType } from "./event.enum";

export interface PolPickWsStartEvent {
  readonly event: PolPickWsEvenType.START;
  readonly data: {
    readonly bet: number;
    readonly price: number;
    readonly startTime: string;
    readonly userId: number;
    readonly betType: GameActionTime;
  };
}
