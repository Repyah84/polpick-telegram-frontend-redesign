import { useContext } from "react";
import { WithdrawStateContext } from "../contexts/withdraw";

export const useWithdraw = () => {
  const context = useContext(WithdrawStateContext);

  if (context === null) {
    throw new Error("Withdraw context not found.");
  }

  const { astronaut, withdrawConfig } = context;

  return {
    astronaut,
    withdrawConfig,
  };
};
