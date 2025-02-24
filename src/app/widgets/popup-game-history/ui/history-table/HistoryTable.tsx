import { PolPickGame } from "../../../../types/game";
import { HistoryTableRow } from "../history-table-row/HistoryTableRow";

import style from "./HistoryTable.module.scss";

interface Props {
  readonly best: PolPickGame[];
}

export const HistoryTable = ({ best }: Props) => {
  return (
    <div className={style.historyTable}>
      {best.map((bet) => (
        <HistoryTableRow key={bet.gameId} bet={bet} />
      ))}
    </div>
  );
};
