import { CountAnimation } from "../../../../components/count-animation/CountAnimation";

import { PolPickGame } from "../../../../types/game";

import coinSvg from "../../../../../assets/img/svg/coin.svg";

import style from "./GameCoins.module.scss";

interface Props {
  readonly balance: number;
  readonly historyBets: PolPickGame[];
  readonly gameIsRun: boolean;
}

export const GameCoinsComponent = ({
  balance,
}: // historyBets,
// gameIsRun,
Props) => {
  // const { navigateAndSetRedirect } = useNavigateWithRedirect();
  // const { startPlaySound } = useSound();
  // const { openPopup } = usePopup();

  // console.log(historyBets, gameIsRun);

  // const [loading, setLoading] = useState(false);

  // const onBetsClickFn = () => {
  //   openPopup({ type: "bets-history", data: historyBets });
  // };

  // const onStoreClick = () => {
  //   setLoading(true);

  //   navigateAndSetRedirect(`/${PolPickPages.STORE}`);
  // };

  // const handleClick = (fn: () => void) => {
  //   startPlaySound("uiGenericSecond");

  //   fn();
  // };

  return (
    <div className={style.gameCoins}>
      {/* <ButtonStoreUi
        disabled={loading || gameIsRun}
        onClick={() => handleClick(onStoreClick)}
      /> */}

      <div className={style.coinsWrapper}>
        <div className={style.coins}>
          <img className={style.image} src={coinSvg} alt="coin" />

          <span className={style.coinsValue}>
            <CountAnimation value={balance} duration={2000} />
          </span>
        </div>
      </div>

      {/* <ButtonBetsUi onClick={() => handleClick(onBetsClickFn)} /> */}
    </div>
  );
};
