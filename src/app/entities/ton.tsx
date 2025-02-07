import { TonConnectUIProvider } from "@tonconnect/ui-react";
import { memo, ReactNode } from "react";
import { APP_URL } from "../const/app-url";
import { TG_UPP_URL } from "../const/tg-app-url";

export const TonConnect = memo(({ children }: { children: ReactNode }) => {
  return (
    <TonConnectUIProvider
      manifestUrl={`${APP_URL}/tonconnect-manifest.json`}
      actionsConfiguration={{
        twaReturnUrl: TG_UPP_URL,
      }}
    >
      {children}
    </TonConnectUIProvider>
  );
});
