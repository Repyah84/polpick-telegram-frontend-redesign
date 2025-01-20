import { GameResultComponent } from "../../../../components/game-result/GameResult";

import style from "./GameHistory.module.scss";

interface Props {
  readonly data: boolean[];
}

export const GameHistoryComponent = ({ data }: Props) => {
  return (
    <div className={style.gameHistory}>
      <span>History:</span>

      <div className={style.container}>
        {data.map((item, index) => (
          <GameResultComponent key={index} isUp={item} />
        ))}
      </div>
    </div>
  );
};
