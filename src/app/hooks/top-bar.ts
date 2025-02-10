import { useLocation } from "react-router";
import { useUserInfo } from "./user-info";
import { useWs } from "./ws";
import { useEffect } from "react";
import { PolPickWsEvenType } from "../types/ws/event.enum";
import { PolPickWsUserEvent } from "../types/ws/user.message";

export const useTopBar = () => {
  const { pathname } = useLocation();

  const { userData, updateUserData } = useUserInfo();

  const { lastMessage } = useWs(["user_state"]);

  useEffect(() => {
    if (lastMessage === null) {
      return;
    }

    const message = JSON.parse(lastMessage.data as string);

    if (message.event === PolPickWsEvenType.USER_STATE) {
      const useState = message.data as PolPickWsUserEvent["data"];

      updateUserData(useState);
    }
  }, [lastMessage]);

  return {
    pathname,
    userData,
  };
};
