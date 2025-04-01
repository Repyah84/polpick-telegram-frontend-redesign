import { useWallet } from "../../hooks/wallet";
import { WithdrawContextProvider } from "../../providers/withdraw";
import { WalletAction } from "./ui/action/WalletAction";
import { HeroWallet } from "./ui/hero/Hero";

import style from "./Wallet.module.scss";

const WalletPageContent = () => {
  const { wallet } = useWallet();

  return (
    <div className={style.walletPage}>
      <div className={style.titleContainer}>
        <h2 className={style.title}>airdrop</h2>

        <h3 className={style.subtitle}>balance</h3>
      </div>

      <HeroWallet className={style.heroContainer} />

      <WalletAction wallet={wallet} className={style.walletAction} />
    </div>
  );
};

export const WalletPage = () => {
  return (
    <WithdrawContextProvider>
      <WalletPageContent />
    </WithdrawContextProvider>
  );
};
