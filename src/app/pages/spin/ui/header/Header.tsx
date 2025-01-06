// import { ButtonChestUi } from "../../../../ui/button-chest/ButtonChest";
import { CountAnimation } from "../../../../components/count-animation/CountAnimation";
// import { ButtonStoreUi } from "../../../../ui/button-store/ButtonStore";
// import { useSound } from "../../../../hooks/sounds";
// import { useNavigateWithRedirect } from "../../../../hooks/navigate-with-redirect";
// import { PolPickPages } from "../../../../types/pages.enum";
// import { useState } from "react";

import coinSvg from "../../../../../assets/img/svg/coin.svg";

import style from "./Header.module.scss";

interface Props {
  readonly userBalance: number;
}

export const WinHeader = ({ userBalance }: Props) => {
  // const { startPlaySound } = useSound();
  // const { navigateAndSetRedirect, navigate } = useNavigateWithRedirect();

  // const [loading, setLoading] = useState(false);

  // const onChestClick = () => {
  //   navigate(`/${PolPickPages.WIN}/${PolPickPages.WIN_CHEST}`);
  // };

  // const onStoreBtnClick = () => {
  //   navigateAndSetRedirect(`/${PolPickPages.STORE}`);
  // };

  // const handleClick = (fn: () => void) => {
  //   setLoading(true);

  //   startPlaySound("uiGenericSecond");

  //   fn();
  // };

  return (
    <div className={style.chestHeader}>
      {/* <ButtonStoreUi
        disabled={ loading}
        onClick={() => handleClick(onStoreBtnClick)}
      /> */}

      <div className={style.coinsWrapper}>
        <div className={style.coins}>
          <img className={style.image} src={coinSvg} alt="coin" />

          <span className={style.coinsValue}>
            <CountAnimation value={userBalance} duration={2000} />
          </span>
        </div>
      </div>

      {/* <ButtonChestUi
        disabled={slotIsRun || loading}
        onClick={() => handleClick(onChestClick)}
      /> */}
    </div>
  );
};
