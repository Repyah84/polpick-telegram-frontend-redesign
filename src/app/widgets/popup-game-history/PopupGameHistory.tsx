import { PolPickGame } from "../../types/game";
import { HistoryTable } from "./ui/history-table/HistoryTable";
import { OrionComponent } from "../../components/orion/Orion";

import archive from "../../../assets/img/webp/archive.webp";

import style from "./PopupGameHistory.module.scss";

interface Props {
  readonly data: unknown;
}

export const PopupGameHistory = ({ data }: Props) => {
  const items = data as PolPickGame[];

  return (
    <div className={style.popupGameHistory}>
      <div className={style.imageContainer}>
        <OrionComponent
          className={style.orion}
          orionColor="blue"
          orionType="multi"
          orionOpacity={0.7}
        />

        <img className={style.image} src={archive} width={163} />
      </div>

      <h2 className={style.title}>Bet history:</h2>

      <div className={style.tableWrapper}>
        <HistoryTable best={items} />
      </div>
    </div>
  );
};
