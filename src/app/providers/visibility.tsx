import { memo, ReactNode, useState } from "react";
import { VisibilityStateContext } from "../contexts/visibility";

export const VisibilityContextProvider = memo(
  ({ children }: { children: ReactNode }) => {
    const [isVisible, setIsVisible] = useState(true);

    return (
      <VisibilityStateContext.Provider value={{ isVisible, setIsVisible }}>
        {children}
      </VisibilityStateContext.Provider>
    );
  }
);
