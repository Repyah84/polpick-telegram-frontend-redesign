import WebApp from "@twa-dev/sdk";

import { headerRequest } from "./base-header-request";

export const userIdHeaderRequest = (request: RequestInit): RequestInit => {
  const req = headerRequest(request);

  const user = WebApp.initDataUnsafe.user;

  if (!user) {
    throw new Error("User id is not valid [userIdHeaderRequest]");
  }

  return {
    ...req,
    headers: {
      ...req.headers,
      "X-USER-ID": user.id.toString(),
    },
  };
};
