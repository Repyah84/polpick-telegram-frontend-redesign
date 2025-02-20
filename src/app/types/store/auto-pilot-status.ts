export interface PolPickStoreAutoPilotStatus {
  readonly active: boolean;
  readonly charges: number;
  readonly boosterEndTime: number;
  readonly farmedReward: number;
  readonly isPurchased: boolean;
  readonly chargesUsed: number;
  readonly farmingRate: number;
  readonly timeUntilNextUse: number;
  readonly activeTime: number;
  readonly maxFarm: number;
  readonly rewardReceived: boolean;
}
