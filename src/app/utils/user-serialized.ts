import { PolPickUser } from "../types/user/user";
import { PolPickUserTelegram } from "../types/user/user-telegram";

export const serializedUser = (
  {
    first_name,
    id,
    language_code,
    last_name,
    username,
    is_premium,
  }: PolPickUserTelegram,
  inviteCode?: string,
  source?: string
): PolPickUser => ({
  id,
  firstName: first_name,
  language: language_code ?? "",
  lastName: last_name ?? "",
  username: username ?? "",
  isPremium: is_premium ?? false,
  inviteCode: inviteCode,
  source,
});
