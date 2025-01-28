import { API_URL } from "../../const/api-url";
import { PolPickQuestReset, PolPickQuests } from "../../types/quest/quests";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

const questsData = (): Promise<PolPickQuests | null> =>
  request(() =>
    fetch(
      `${API_URL}/quests?skip=0&take=50`,
      userIdHeaderRequest({
        method: "GET",
      })
    )
  );

const reset = (questId: number): Promise<PolPickQuestReset | null> =>
  request(() =>
    fetch(
      `${API_URL}/quests/${questId}/reset`,
      userIdHeaderRequest({ method: "POST" })
    )
  );

export { questsData, reset };
