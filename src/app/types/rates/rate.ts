import { Symbols } from "../symbols.enum";

export interface PolPickRate {
  readonly rate: number;
  readonly symbol: Symbols;
  readonly timestamp: string;
}
