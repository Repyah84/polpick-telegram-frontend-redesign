import { PolPickGame } from "../../types/game";
import { HistoryTable } from "./ui/history-table/HistoryTable";

import style from "./PopupGameHistory.module.scss";

interface Props {
  readonly data: unknown;
}

export const PopupGameHistory = ({ data }: Props) => {
  const items = data as PolPickGame[];

  return (
    <div className={style.popupGameHistory}>
      <h2 className={style.title}>Bet history:</h2>

      <div className={style.tableWrapper}>
        <HistoryTable best={items} />
      </div>
    </div>
  );
};
