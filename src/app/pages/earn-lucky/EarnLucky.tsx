import { useQuests } from "../../hooks/quests";
import { QuestWidget } from "../../widgets/quest/Quest";

import style from "./EarnLucky.module.scss";
import { PolPickQuestData } from "../../types/quest/quest-data";

const sortColBack: (a: PolPickQuestData, b: PolPickQuestData) => number = (
  a,
  b
) => Number(a.isRewardClaimed) - Number(b.isRewardClaimed);

export const EarnLuckyPage = () => {
  const { quests, questClaim, questReset, questOpenExternalLink } = useQuests();

  return (
    <div className={style.earnLucky}>
      <div className={style.container}>
        {quests === null ? (
          <h3>Tasks list is empty</h3>
        ) : (
          quests.items
            .sort(sortColBack)
            .map((quest) => (
              <QuestWidget
                key={quest.id}
                questClaim={questClaim}
                questOpenExternalLink={questOpenExternalLink}
                resetQuest={questReset}
                quest={quest}
              />
            ))
        )}
      </div>
    </div>
  );
};
