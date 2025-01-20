import { SvgButtonGameUp } from "../svg-game-up/SvgGameUp";
import { SvgButtonGameDown } from "../svg-game-down/SvgGameDown";
import { GameActionTime } from "../../../../types/game-type";
import { ButtonGame } from "../button-game/ButtonGame";
import { SvgGame } from "../game/Game";
import { GameInfoContainer } from "../game-info/GameInfo";
import { useSound } from "../../../../hooks/sounds";
import { usePopup } from "../../../../hooks/popup";
import { PolPickUserInfo } from "../../../../types/user/user-info";

import style from "./GameController.module.scss";

interface Props {
  readonly userInfo: PolPickUserInfo | null;
  readonly win: boolean | null;
  readonly price: number;
  readonly betPrice: number;
  readonly lastPrise: number;
  readonly gameState: GameActionTime;
  readonly gameStartUp: () => void;
  readonly gameStartDown: () => void;
}

export const GameControllerComponent = ({
  win,
  price,
  gameState,
  lastPrise,
  betPrice,
  userInfo,
  gameStartDown,
  gameStartUp,
}: Props) => {
  const isHasNotEnergy = userInfo !== null && userInfo.energy < 1;

  const { startPlaySound } = useSound();

  const { openPopup } = usePopup();

  const handleButtonClick = (playSound: () => void, gameStart: () => void) => {
    playSound();

    if (gameState === null && isHasNotEnergy) {
      openPopup({ type: "out-of-energy" });

      return;
    }

    gameStart();
  };

  const onGameStartDownClick = () => {
    handleButtonClick(() => startPlaySound("redDown"), gameStartDown);
  };

  const onGameStartUpClick = () => {
    handleButtonClick(() => startPlaySound("greenUp"), gameStartUp);
  };

  return (
    <div className={style.gameController}>
      <div className={style.gameInfoWrapper}>
        <div className={style.game}>
          {userInfo !== null && (
            <GameInfoContainer
              win={win}
              price={price}
              betPrice={betPrice}
              gameIsRun={gameState !== null}
              userInfo={userInfo}
              lastPrise={lastPrise}
            />
          )}
        </div>

        <div className={style.gameInfo}>
          <SvgGame />
        </div>
      </div>

      <div className={style.action}>
        <ButtonGame
          onClick={onGameStartDownClick}
          disabled={gameState !== "down" && gameState !== null}
        >
          <SvgButtonGameDown isActive={gameState === "down"} />
        </ButtonGame>

        <ButtonGame
          onClick={onGameStartUpClick}
          disabled={gameState !== "up" && gameState !== null}
        >
          <SvgButtonGameUp isActive={gameState === "up"} />
        </ButtonGame>
      </div>
    </div>
  );
};
