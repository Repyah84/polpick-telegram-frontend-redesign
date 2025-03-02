import { memo, ReactNode } from "react";
import { useAccess } from "../hooks/access";
import { WebLockScreenWidget } from "../widgets/web-lock-screen/WebLockScreen";

export const AccessEntity = memo(({ children }: { children: ReactNode }) => {
  // const access = useAccess();

  // if (access === null) {
  //   return <></>;
  // }

  // return access ? children : <WebLockScreenWidget />;

  return <WebLockScreenWidget />;
});
