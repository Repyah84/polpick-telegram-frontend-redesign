import { SpinItemComponent } from "../../../../components/spin-animation/components/spin-item/SpinItem";

import arrowRight from "../../../../../assets/img/svg/game-arrow-right.svg";
import arrowRightTop from "../../../../../assets/img/svg/game-arrow-right-top.svg";
import arrowRightBottom from "../../../../../assets/img/svg/game-arrow-right-bottom.svg";

import style from "./Arrows.module.scss";

interface Props {
  readonly gameIsRan: boolean;
  readonly showResult: boolean;
  readonly betPrice: number;
  readonly currentPrice: number;
}

const CurrentArrow = ({
  betPrice,
  currentPrice,
}: {
  readonly betPrice: number;
  readonly currentPrice: number;
}) => {
  return (
    <div className={style.currentArrow}>
      <img
        className={style.item}
        src={
          betPrice === currentPrice
            ? arrowRight
            : betPrice > currentPrice
            ? arrowRightBottom
            : arrowRightTop
        }
      />
    </div>
  );
};

export const Arrows = ({
  currentPrice,
  betPrice,
  gameIsRan,
  showResult,
}: Props) => {
  const items = [
    <img className={style.item} src={arrowRight} />,
    <img className={style.item} src={arrowRightTop} />,
    <img className={style.item} src={arrowRightBottom} />,
    <img className={style.item} src={arrowRight} />,
    <img className={style.item} src={arrowRightBottom} />,
    <img className={style.item} src={arrowRightTop} />,
    <img className={style.item} src={arrowRight} />,
    <img className={style.item} src={arrowRightBottom} />,
    <img className={style.item} src={arrowRight} />,
    <img className={style.item} src={arrowRightTop} />,
  ];

  return (
    <div className={style.arrows}>
      {gameIsRan ? (
        <SpinItemComponent items={items} />
      ) : (
        showResult && (
          <CurrentArrow betPrice={betPrice} currentPrice={currentPrice} />
        )
      )}
    </div>
  );
};
