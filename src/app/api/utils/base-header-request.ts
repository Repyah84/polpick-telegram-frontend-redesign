import { API_KEY } from "../../const/api-key";

export const headerRequest = (request: RequestInit): RequestInit => ({
  headers: {
    "Content-Type": "application/json",
    "XX-API-KEY": API_KEY,
    "Cache-Control": "no-cache, no-store, must-revalidate",
    "Pragma": "no-cache",
    "Expires": "0",
  },
  ...request,
});
