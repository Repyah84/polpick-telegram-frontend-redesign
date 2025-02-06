import { WalletAction } from "./ui/action/WalletAction";
import { HeroWallet } from "./ui/hero/Hero";

import style from "./Wallet.module.scss";

export const WalletPage = () => {
  return (
    <div className={style.walletPage}>
      <div className={style.titleContainer}>
        <h2 className={style.title}>airdrop</h2>

        <h3 className={style.subtitle}>balance</h3>
      </div>

      <HeroWallet className={style.heroContainer} />

      <WalletAction className={style.walletAction} />
    </div>
  );
};
