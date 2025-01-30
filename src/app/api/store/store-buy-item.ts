import { API_URL } from "../../const/api-url";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const storeBuyItem = (id: string): Promise<{ link: string } | null> =>
  request(() =>
    fetch(`${API_URL}/store/${id}`, userIdHeaderRequest({ method: "POST" }))
  );
