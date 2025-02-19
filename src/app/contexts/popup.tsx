import { createContext, memo, ReactNode, useState } from "react";

export type PopupType =
  | "invite-friends"
  | "bets-history"
  | "rewards-info"
  | "chest-exchange"
  | "store-rocket-bot-buy"
  | "store-rocket-bot-claim"
  | "store-rocket-bot-timer"
  | "store-rocket-update"
  | "store-recharge-energy"
  | "store-lucky-spin"
  | "store-out-of-gold-popup"
  | "store-double-rewards"
  | "out-of-energy"
  | "tutorial-multiplier"
  | "leader-board-win-reward"
  | "leader-board-reward"
  | "autopilot"
  | "chest-contains"
  | "chest-open"
  | "chest-open-result"
  | "daily-rewards"
  | "withdraw"
  | "withdraw-result"
  | "lucky-spin";

export interface Popup {
  readonly type: PopupType | null;
  readonly data?: unknown;
  readonly action?: (value?: unknown) => Promise<void>;
}

export interface ContextState {
  popup: Popup | null;
  setPopup: React.Dispatch<React.SetStateAction<Popup | null>>;
}

export const PopupStateContext = createContext<ContextState | null>(null);

export const PopupContext = memo(({ children }: { children: ReactNode }) => {
  const [popup, setPopup] = useState<Popup | null>(null);

  return (
    <PopupStateContext.Provider
      value={{
        popup,
        setPopup,
      }}
    >
      {children}
    </PopupStateContext.Provider>
  );
});
