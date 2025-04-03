import { QuestWidget } from "../../widgets/quest/Quest";
import { useQuests } from "../../hooks/quests";
import { PolPickQuestData } from "../../types/quest/quest-data";

import style from "./EarnLucky.module.scss";

const sortColBack: (a: PolPickQuestData, b: PolPickQuestData) => number = (
  a,
  b
) => Number(a.isRewardClaimed) - Number(b.isRewardClaimed);

export const EarnLuckyPage = () => {
  const { quests } = useQuests();

  return (
    <div className={style.earnLucky}>
      <div className={style.container}>
        {quests === null ? (
          <h3>Tasks list is empty</h3>
        ) : (
          quests.items
            .sort(sortColBack)
            .map((quest) => <QuestWidget key={quest.id} quest={quest} />)
        )}
      </div>
    </div>
  );
};
