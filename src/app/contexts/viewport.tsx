import { createContext, memo, ReactNode, useState } from "react";

type PopupPosition = "start" | "center" | "end";

export interface ContextState {
  popupPosition: PopupPosition;
  setPopupPosition: React.Dispatch<React.SetStateAction<PopupPosition>>;
}

export const ViewportContextStateContext = createContext<ContextState | null>(
  null
);

export const ViewportContext = memo(({ children }: { children: ReactNode }) => {
  const [popupPosition, setPopupPosition] = useState<PopupPosition>("end");

  return (
    <ViewportContextStateContext.Provider
      value={{
        popupPosition,
        setPopupPosition,
      }}
    >
      {children}
    </ViewportContextStateContext.Provider>
  );
});
