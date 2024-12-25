export interface PolPickUserTelegram {
  readonly id: number;
  readonly first_name: string;
  readonly username?: string;
  readonly allows_write_to_pm?: boolean;
  readonly last_name?: string;
  readonly language_code?: string;
  readonly is_premium?: boolean;
}
