import { useTelegramSdk } from "./telegramSdk";
import { useCerateUser } from "../store/user";
import { serializedUser } from "../utils/user-serialized";
import { useEffect } from "react";
import { userTutorialComplete } from "../api/users/tutorial";
import { userTutorialMultiplayerComplete } from "../api/users/tutorial-multiplayer";

export const useUser = () => {
  const { getUser, getStartParam } = useTelegramSdk();

  const user = useCerateUser((state) => state.user);

  const getPolPickUser = useCerateUser((state) => state.getUser);

  const tutorialComplete = () => userTutorialComplete();

  const tutorialMultiplayerComplete = () => userTutorialMultiplayerComplete();

  const startParam = getStartParam();

  const params = new URLSearchParams(
    startParam ? startParam.replace("__", "&") : ""
  );

  const inviteCode = params.get("inviteCode") || undefined;
  const source = params.get("source") || undefined;

  useEffect(() => {
    const userTelegram = getUser();

    if (userTelegram === undefined || user !== null) {
      return;
    }

    void getPolPickUser(serializedUser(userTelegram, inviteCode, source));
  }, []);

  const userRevalidate = async () => {
    const userTelegram = getUser();

    if (userTelegram === undefined) {
      return;
    }

    return getPolPickUser(serializedUser(userTelegram, inviteCode, source));
  };

  return {
    user,
    tutorialComplete,
    tutorialMultiplayerComplete,
    userRevalidate,
  };
};
