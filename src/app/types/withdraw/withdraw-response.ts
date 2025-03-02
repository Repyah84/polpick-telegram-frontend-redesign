import { PopupWithdrawResultType } from "./popup-withdraw-result-type";

export interface WithdrawResponse {
  message: string;
  status: PopupWithdrawResultType;
}
