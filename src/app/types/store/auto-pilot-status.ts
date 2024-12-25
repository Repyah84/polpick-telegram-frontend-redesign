export interface PolPickStoreAutoPilotStatus {
  readonly active: boolean;
  readonly charges: number;
  readonly elapsedTime: number;
  readonly farmedReward: number;
  readonly is_purchased: boolean;
  readonly chargesUsed: number;
  readonly farmingRate: number;
  readonly timeUntilNextUse: number;
  readonly activeTime: number;
  readonly maxFarm: number;
}
