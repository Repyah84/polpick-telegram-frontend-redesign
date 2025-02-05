import { useLocation } from "react-router";
import { useUserInfo } from "./user-info";

export const useTopBar = () => {
  const { pathname } = useLocation();

  const { userData } = useUserInfo();

  // TODO: add possibility to sync claim meteors and items from store

  return {
    pathname,
    userData,
  };
};
