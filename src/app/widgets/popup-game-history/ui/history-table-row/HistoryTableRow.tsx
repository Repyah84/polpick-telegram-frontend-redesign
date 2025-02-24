import { EarnComponent } from "../../../../components/earn/Earn";
import { GameResultComponent } from "../../../../components/game-result/GameResult";
import { PolPickGame } from "../../../../types/game";
import { format } from "../../../../utils/format-date";
import { HistoryTableHeader } from "../history-table-header/HistoryTableHeader";

import style from "./HistoryTableRow.module.scss";

interface Props {
  readonly bet: PolPickGame;
}

export const HistoryTableRow = ({ bet }: Props) => {
  const result = bet.finishPrice - bet.startPrice > 0;

  return (
    <div className={style.historyTableRow}>
      <HistoryTableHeader className={style.header} />

      <GameResultComponent isUp={result} className={style.gameResult}>
        {result ? <span>Up</span> : <span>Down</span>}
      </GameResultComponent>

      <EarnComponent value={bet.bet} className={style.reward} />

      <span is-win={bet.isWin.toString()} className={style.resultTitle}>
        {bet.isWin ? <span>Win</span> : <span>Lose</span>}!
      </span>

      <EarnComponent value={bet.winAmount || 0} className={style.reward} />

      <span className={style.time}>{format(bet.startTime)}</span>
    </div>
  );
};
