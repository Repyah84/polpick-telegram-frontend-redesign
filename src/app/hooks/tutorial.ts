import { useContext, useEffect } from "react";
import { TutorialStateContext } from "../contexts/tutorial";
import { useLocalStorage } from "./local-storage";
import { PolpickStorageKey } from "../types/storage-key";
import { useUser } from "./user";
import { userTutorialComplete } from "../api/users/tutorial/complete";
import { userVerifySubscription } from "../api/users/verify-subscription";
import { useUserInfo } from "./user-info";

export const useTutorial = () => {
  const context = useContext(TutorialStateContext);

  if (context === null) {
    throw new Error("Tutorial context i not provide");
  }

  const { user, userRevalidate } = useUser();
  const { userData } = useUserInfo();

  const { setToStorage, getSDataFromStorage, removeDataFromStorage } =
    useLocalStorage();

  const { tutorialState, setTutorialState } = context;

  useEffect(() => {
    if (user === null || user.isTutorialCompleted) {
      if (tutorialState !== null) {
        resetStep();
      }

      return;
    }

    const storeStep = getCurrentState();

    if (storeStep !== null && tutorialState === null) {
      updateState(storeStep);

      return;
    }

    if (tutorialState === null) {
      updateState(0);
    }

    if (tutorialState === 9 || tutorialState === 10) {
      setToStorage<number>(PolpickStorageKey.TUTORIAL, tutorialState);
    }
  }, [user, tutorialState]);

  const updateState = (value: number | null) => {
    setTutorialState(value);
  };

  const nextStep = () => {
    const value = tutorialState === null ? 0 : tutorialState + 1;

    setTutorialState(value);
  };

  const getCurrentState = () => {
    return getSDataFromStorage<number>(PolpickStorageKey.TUTORIAL);
  };

  const resetStep = () => {
    setTutorialState(null);

    removeDataFromStorage(PolpickStorageKey.TUTORIAL);
  };

  const tutorialComplete = () =>
    userTutorialComplete().then(() => {
      return userRevalidate();
    });

  const subscriptionVerify = () => userVerifySubscription();

  return {
    userData,
    tutorialState,
    updateState,
    nextStep,
    getCurrentState,
    resetStep,
    tutorialComplete,
    subscriptionVerify,
  };
};
