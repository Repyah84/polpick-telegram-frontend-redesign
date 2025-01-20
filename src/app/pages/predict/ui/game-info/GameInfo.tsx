import { memo } from "react";
import { ProgressBarComponent } from "../../../../components/progress-bar/ProgressBar";
import { StringAnimation } from "../../../../components/string-animation/StringAnimation";
import { SpinAnimation } from "../../../../components/spin-animation/SpinAnimation";
import { TimerComponent } from "../../../../components/timer/Timer";
import { Arrows } from "../arraows/Arrows";
import { PolPickUserInfo } from "../../../../types/user/user-info";

import lightningIcon from "../../../../../assets/img/svg/lightning.svg";

import style from "./GameInfo.module.scss";

interface Props {
  readonly win: boolean | null;
  readonly price: number;
  readonly betPrice: number;
  readonly lastPrise: number;
  readonly gameIsRun: boolean;
  readonly userInfo: PolPickUserInfo;
}

export const GameInfoContainer = memo(
  ({
    win,
    price,
    gameIsRun,
    lastPrise,
    betPrice,
    userInfo: { maxEnergy, energy, energyRefillTime },
  }: Props) => {
    const value = (Math.floor(price * 100) / 100).toFixed(2);

    const hasRefile = energy < maxEnergy;

    const energySize = energy > maxEnergy ? 100 : (energy / maxEnergy) * 100;

    const formattedValue = parseFloat(value).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    return (
      <div className={style.gameInfo}>
        <span className={style.title}>Price</span>

        <div className={style.priceWrapper}>
          <Arrows
            betPrice={betPrice}
            currentPrice={lastPrise}
            gameIsRan={gameIsRun}
            showResult={win !== null}
          />

          <span className={style.value}>
            $
            {gameIsRun ? (
              <SpinAnimation />
            ) : (
              <StringAnimation value={formattedValue} />
            )}
          </span>
        </div>

        <div className={style.progress}>
          <img width={20} height={20} src={lightningIcon} alt="lightning" />

          <div className={style.progressContainer}>
            <ProgressBarComponent progress={energySize} />
          </div>

          <span className={style.progressNumber}>
            {energy}/<span className={style.point}>{maxEnergy}</span>
          </span>
        </div>

        {hasRefile && (
          <div className={style.recharge}>
            <span className={style.typeTitle}>1 Energy in</span>{" "}
            <TimerComponent run={true} time={energyRefillTime} />
          </div>
        )}
      </div>
    );
  }
);
