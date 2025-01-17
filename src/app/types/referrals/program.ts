export interface PolPickReferralsProgram {
  readonly referralsCountRange: string;
  readonly rewardAmount: number;
  readonly premiumRewardAmount: number;
  readonly bonus: number;
  readonly isCurrentlyOnThisStep: boolean;
  readonly percentageOfIncome?: number;
}
