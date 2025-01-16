export interface PolPickReferralsProgram {
  readonly referralsCountRange: string;
  readonly rewardAmount: number;
  readonly premiumRewardAmount: number;
  readonly bonus: number;
  readonly percentageOfIncome?: number;
  readonly isCurrentlyOnThisStep: boolean;
}
