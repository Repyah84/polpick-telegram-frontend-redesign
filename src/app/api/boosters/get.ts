import { API_URL } from "../../const/api-url";
import { PolPickBoostersResponse } from "../../types/boosters/response";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const getBoosters = (): Promise<PolPickBoostersResponse | null> =>
  request(() =>
    fetch(`${API_URL}/boosters`, userIdHeaderRequest({ method: "GET" }))
  );
