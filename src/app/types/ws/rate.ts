import { PolPickWsEvenType } from "./event.enum";

export interface PolPickWsRateEvent {
  readonly event: PolPickWsEvenType.RATES;
  readonly data: {
    readonly symbol: string;
    readonly rate: number;
    readonly timestamp: number;
  };
}
