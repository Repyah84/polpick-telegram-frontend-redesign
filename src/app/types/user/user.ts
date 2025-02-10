export interface PolPickUser {
  readonly id: number;
  readonly firstName: string;
  readonly lastName: string;
  readonly username: string;
  readonly language: string;
  readonly isPremium: boolean;
  readonly inviteCode?: string;
  readonly isTutorialCompleted?: boolean;
  readonly isMultiplierTutorialCompleted?: boolean;
  readonly source?: string;
}
