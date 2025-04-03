import { useContext } from "react";
import { VisibilityStateContext } from "../contexts/visibility";

export const useVisible = () => {
  const context = useContext(VisibilityStateContext);

  if (context === null) {
    throw new Error("VisibilityStateContext not provide");
  }

  const { isVisible, setIsVisible } = context;

  const visibleChange = (value: boolean) => {
    setIsVisible(value);
  };

  return { isVisible, visibleChange };
};
