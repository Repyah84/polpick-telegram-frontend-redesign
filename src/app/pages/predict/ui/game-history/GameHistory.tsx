import style from "./GameHistory.module.scss";
import { GameResultComponent } from "../../../../components/game-result/GameResult";

interface Props {
  readonly data: boolean[];
}

export const GameHistoryComponent = ({ data }: Props) => {
  return (
    <div className={style.gameHistory}>
      <span>History:</span>

      <div className={style.container}>
        {data.map((item, index) => (
          <GameResultComponent key={index} is={item} />
        ))}
      </div>
    </div>
  );
};
