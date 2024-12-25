import { reset } from "../api/quests/quests";
import { useTelegramSdk } from "./telegramSdk";
import { useRevalidate } from "./revalidate";
import { getQuestActionVerify } from "../api/quests/action/verify";
import { getQuestActionGo } from "../api/quests/action/go";

export const useQuests = () => {
  const { openLink, openTelegramLink } = useTelegramSdk();

  const revalidate = useRevalidate();

  const questClaim = async (questId: number) =>
    getQuestActionVerify(questId).then((response) => {
      revalidate();

      return response;
    });

  const questOpenExternalLink = async (id: number, link: string) =>
    getQuestActionGo(id).then((response) => {
      if (link.includes("t.me/")) {
        openTelegramLink(link);
      } else {
        openLink(link);
      }

      revalidate();

      return response;
    });

  const questReset = async (questId: number) => reset(questId);

  return {
    questClaim,
    questOpenExternalLink,
    revalidate,
    questReset,
  };
};
