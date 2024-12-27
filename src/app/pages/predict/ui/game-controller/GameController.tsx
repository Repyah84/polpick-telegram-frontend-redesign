import { SvgButtonGameUp } from "../svg-game-up/SvgGameUp";
import { SvgButtonGameDown } from "../svg-game-down/SvgGameDown";
import { GameActionTime } from "../../../../types/game-type";
import { ButtonGame } from "../button-game/ButtonGame";
import { SvgGame } from "../game/Game";
import { GameInfoContainer } from "../game-info/GameInfo";
import { useSound } from "../../../../hooks/sounds";
import { usePopup } from "../../../../hooks/popup";

import style from "./GameController.module.scss";

interface Props {
  readonly win: boolean | null;
  readonly price: number;
  readonly betPrice: number;
  readonly lastPrise: number;
  readonly energy: number;
  readonly isHasNotEnergy: boolean;
  readonly gameState: GameActionTime;
  readonly refile: number;
  readonly hasRefile: boolean;
  readonly maxEnergy: number;
  readonly gameStartUp: () => void;
  readonly gameStartDown: () => void;
}

export const GameControllerComponent = ({
  win,
  price,
  energy,
  isHasNotEnergy,
  gameState,
  hasRefile,
  refile,
  lastPrise,
  betPrice,
  maxEnergy,
  gameStartDown,
  gameStartUp,
}: Props) => {
  const { startPlaySound } = useSound();

  const { open } = usePopup([
    {
      type: "out-of-energy",
    },
  ]);

  const handleButtonClick = (playSound: () => void, gameStart: () => void) => {
    playSound();

    if (gameState === null && isHasNotEnergy) {
      open("out-of-energy");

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
          <GameInfoContainer
            win={win}
            price={price}
            betPrice={betPrice}
            gameIsRun={gameState !== null}
            energy={energy}
            lastPrise={lastPrise}
            hasRefile={hasRefile}
            refile={refile}
            maxEnergy={maxEnergy}
          />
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
