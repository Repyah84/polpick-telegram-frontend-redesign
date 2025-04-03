import { questsData, reset } from "../api/quests/quests";
import { useTelegramSdk } from "./telegramSdk";
import { getQuestActionVerify } from "../api/quests/action/verify";
import { getQuestActionGo } from "../api/quests/action/go";
import { useContext } from "react";
import { QuestStateContext } from "../contexts/quest";

export const useQuests = () => {
  const context = useContext(QuestStateContext);

  if (context === null) {
    throw new Error("Quest context is not provide");
  }

  const { quests, setQuests } = context;

  const { openLink, openTelegramLink } = useTelegramSdk();

  const revalidateQuests = () =>
    questsData().then((response) => {
      setQuests(response);

      return response;
    });

  const questClaim = async (questId: number) =>
    getQuestActionVerify(questId).then(() => {
      return revalidateQuests();
    });

  const questOpenExternalLink = async (id: number, link: string) =>
    getQuestActionGo(id).then(() => {
      if (link.includes("t.me/")) {
        openTelegramLink(link);

        return revalidateQuests();
      } else {
        openLink(link);

        return null;
      }
    });

  const questReset = async (questId: number) => reset(questId);

  return {
    quests,
    questClaim,
    questOpenExternalLink,
    revalidateQuests,
    questReset,
    setQuests,
  };
};
