import { QuestWidget } from "../../widgets/quest/Quest";

import { useQuests } from "../../hooks/quests";

import { PolPickQuestData } from "../../types/quest/quest-data";
import { QuestStatus } from "../../types/quest/quest-status.enum";

import style from "./EarnLucky.module.scss";

const sortColBack: (a: PolPickQuestData, b: PolPickQuestData) => number = (
  a,
  b
) => Number(a.isRewardClaimed) - Number(b.isRewardClaimed);

export const EarnLuckyPage = () => {
  const {
    quests,
    questClaim,
    questReset,
    questOpenExternalLink,
    setQuests,
    revalidateQuests,
  } = useQuests();

  const validatingQuest = (id: number) => {
    if (quests !== null) {
      const newQuests = quests.items.map((quest) => {
        if (quest.id === id) {
          return {
            ...quest,
            status: QuestStatus.VALIDATING,
          };
        }

        return quest;
      });

      setQuests(() => ({ total: quests.total, items: newQuests }));
    }

    const timeout = setTimeout(() => {
      revalidateQuests();

      clearTimeout(timeout);
    }, 10000);
  };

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
                validatingQuest={validatingQuest}
              />
            ))
        )}
      </div>
    </div>
  );
};
