import { useEffect, useState } from "react";
import { useLocalStorage } from "./local-storage";
import { useQuests } from "./quests";
import { useVisible } from "./visible";
import { PolPickQuestData } from "../types/quest/quest-data";
import { PolpickStorageKey } from "../types/storage-key";
import { PolPickQuestType } from "../types/quest/quest-type.enum";
import { useCountdownTimer } from "../hooks/timer";
import { useMetrics } from "../hooks/metrics";
import { QuestStatus } from "../types/quest/quest-status.enum";

export type QuestStorageData = Record<number, number>;

export const useQuestValidation = (
  quest: PolPickQuestData,
  validationTime: number = 3000
) => {
  const timeEndFc = () => {
    deleteQuest();

    void revalidateQuests();
  };

  const { trackEvent } = useMetrics(null);

  const { getSDataFromStorage, setToStorage } = useLocalStorage();
  const { isVisible } = useVisible();
  const { revalidateQuests, questClaim, questReset, questOpenExternalLink } =
    useQuests();
  const { timerRun, clearTimer } = useCountdownTimer({
    timerEnd: timeEndFc,
  });

  const [cacheQuest, setCacheQuest] = useState(quest);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const questStorage = validQuest();

    if (questStorage === null) {
      setCacheQuest(quest);

      return;
    }

    if (questStorage === 0 && isVisible) {
      updateQuest();

      timerRun(validationTime);
    }

    setCacheQuest((state) => ({ ...state, status: QuestStatus.VALIDATING }));
  }, [isVisible, quest]);

  useEffect(() => {
    const quest = validQuest();

    if (quest === null) {
      return;
    }

    const time = Date.now() - quest;

    if (time < validationTime) {
      timerRun(time);
    } else {
      deleteQuest();
    }

    return () => {
      clearTimer();
    };
  }, []);

  const addQuest = () => {
    let quests = {
      [cacheQuest.id]: 0,
    };

    const questsData = getSDataFromStorage<QuestStorageData>(
      PolpickStorageKey.QUESTS
    );

    if (questsData !== null) {
      if (questsData[cacheQuest.id]) {
        return;
      }

      quests = { ...questsData, ...quests };
    }

    setToStorage<QuestStorageData>(PolpickStorageKey.QUESTS, quests);
  };

  const deleteQuest = () => {
    validQuest((questsData) => {
      delete questsData[cacheQuest.id];

      setToStorage<QuestStorageData>(PolpickStorageKey.QUESTS, questsData);
    });
  };

  const updateQuest = () => {
    validQuest((questsData) => {
      questsData[cacheQuest.id] = Date.now();

      setToStorage<QuestStorageData>(PolpickStorageKey.QUESTS, questsData);
    });
  };

  const validQuest = (fn?: (quest: QuestStorageData) => void) => {
    const questsData = getSDataFromStorage<QuestStorageData>(
      PolpickStorageKey.QUESTS
    );

    if (questsData === null || questsData[cacheQuest.id] === undefined) {
      return null;
    }

    if (fn !== undefined) {
      fn(questsData);
    }

    return questsData[cacheQuest.id];
  };

  const onLinkFlick = () => {
    if (
      cacheQuest.type !== PolPickQuestType.FARM &&
      cacheQuest.type !== PolPickQuestType.INVITATION
    ) {
      questOpenExternalLink(cacheQuest.id, cacheQuest.externalLink);

      if (
        cacheQuest.status !== QuestStatus.COMPLETED &&
        cacheQuest.status !== QuestStatus.ERROR &&
        cacheQuest.status !== QuestStatus.IN_PROGRESS &&
        cacheQuest.socialMediaType !== "Telegram"
      ) {
        addQuest();
      }
    }
  };

  const onClaimClick = async () => {
    if (loading) {
      return;
    }

    trackEvent({
      header: "Quest",
      data: {
        ["Quest Name"]: cacheQuest.text,
        ["Quest ID"]: cacheQuest.id,
        ["Quest Reward"]: cacheQuest.reward ?? 0,
      },
    });

    setLoading(true);

    if (cacheQuest.status === QuestStatus.ERROR) {
      await questReset(cacheQuest.id);
    }

    await questClaim(cacheQuest.id);

    setLoading(false);
  };

  return {
    loading,
    cacheQuest,
    onLinkFlick,
    onClaimClick,
  };
};
