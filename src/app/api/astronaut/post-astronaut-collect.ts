import { API_URL } from "../../const/api-url";
import { Astronaut } from "../../types/astronaut/astronaut";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const astronautCollectReward = (): Promise<Astronaut | null> =>
  request(() =>
    fetch(
      `${API_URL}/astronaut/collect`,
      userIdHeaderRequest({ method: "POST" })
    )
  );
