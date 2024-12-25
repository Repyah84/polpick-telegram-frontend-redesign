import { GameActionTime } from "../game-type";
import { PolPickWsEvenType } from "./event.enum";

export interface PolPickWsGameEvent {
  readonly event: PolPickWsEvenType.GAME_FINISHED;
  readonly data: {
    readonly bet: number;
    readonly betType: GameActionTime;
    readonly gameId: number;
    readonly startTime: string;
    readonly startPrice: number;
    readonly duration: number;
    readonly isFinished: boolean;
    readonly endTime?: string;
    readonly isWin?: boolean;
    readonly winAmount?: number;
    readonly isStreak?: boolean;
    readonly streak?: number;
    readonly finishPrice?: number;
  };
}
