import { memo, ReactNode, useEffect } from "react";
import { useVisible } from "../hooks/visible";

export const Visible = memo(
  ({ children }: { readonly children: ReactNode }) => {
    const { visibleChange } = useVisible();

    const visibilityChange = () => {
      visibleChange(document.visibilityState === "visible");
    };

    useEffect(() => {
      document.addEventListener("visibilitychange", visibilityChange);

      return () => {
        document.removeEventListener("visibilitychange", visibilityChange);
      };
    }, []);

    return children;
  }
);
