import { getUserInfo } from "../api/users/info";

export const useUserInfo = () => {
  const userInfo = getUserInfo;

  return { userInfo };
};
