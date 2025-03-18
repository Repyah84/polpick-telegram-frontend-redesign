import style from "./PointWithPriceDifference.module.scss";

interface Props {
  readonly x: number;
  readonly y: number;
  readonly value: string;
  readonly gameIsRun: boolean;
}

export const PointWithPriceDifference = ({ x, y, value, gameIsRun }: Props) => {
  return (
    <div
      style={{
        transform: `translate(${x}px, ${y}px)`,
        transition: "all 2s",
      }}
      className={style.tabletContainer}
    >
      {gameIsRun && <div className={style.tablet}>{value}%</div>}
    </div>
  );
};
