import { createContext, memo, ReactNode, useState } from "react";

export type PopupType =
  | "invite-friends"
  | "bets-history"
  | "store-double-rewards"
  | "out-of-energy"
  | "autopilot"
  | "chest-contains"
  | "chest-open"
  | "chest-open-result"
  | "daily-rewards"
  | "withdraw"
  | "withdraw-result"
  | "lucky-spin"
  | "tutorial-chest-open";

type PopupPosition = "start" | "center" | "end";

export interface Popup {
  readonly type: PopupType | null;
  readonly data?: unknown;
  readonly action?: (value?: unknown) => Promise<void>;
}

export interface ContextState {
  popup: Popup | null;
  setPopup: React.Dispatch<React.SetStateAction<Popup | null>>;
  popupPosition: PopupPosition;
  setPopupPosition: React.Dispatch<React.SetStateAction<PopupPosition>>;
}

export const PopupStateContext = createContext<ContextState | null>(null);

export const PopupContext = memo(({ children }: { children: ReactNode }) => {
  const [popup, setPopup] = useState<Popup | null>(null);
  const [popupPosition, setPopupPosition] = useState<PopupPosition>("end");

  return (
    <PopupStateContext.Provider
      value={{
        popup,
        setPopup,
        popupPosition,
        setPopupPosition,
      }}
    >
      {children}
    </PopupStateContext.Provider>
  );
});
