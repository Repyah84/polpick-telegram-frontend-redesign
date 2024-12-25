import { API_URL } from "../../const/api-url";
import { PolPickConfig } from "../../types/config";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const configuration = (): Promise<PolPickConfig | null> =>
  request(() =>
    fetch(`${API_URL}/configurations`, userIdHeaderRequest({ method: "GET" }))
  );
