import { useContext, useEffect } from "react";
import { TutorialStateContext } from "../contexts/tutorial";
import { useLocalStorage } from "./local-storage";
import { PolpickStorageKey } from "../types/storage-key";
import { useUser } from "./user";

export const useTutorial = () => {
  const context = useContext(TutorialStateContext);

  if (context === null) {
    throw new Error("Tutorial context i not provide");
  }

  const { user } = useUser();

  const { setToStorage, getSDataFromStorage } = useLocalStorage();

  const { tutorialState, setTutorialState } = context;

  useEffect(() => {
    if (user === null || user.isTutorialCompleted) {
      return;
    }

    const currentState = getCurrentState();

    updateState(
      currentState === null || currentState === -1 ? 0 : currentState
    );
  }, [user]);

  const updateState = (value: number | null) => {
    setTutorialState(value);
    setToStorage<number | null>(PolpickStorageKey.TUTORIAL, value);
  };

  const nextStep = () => {
    const value = tutorialState === null ? 0 : tutorialState + 1;

    setTutorialState(value);
    setToStorage<number>(PolpickStorageKey.TUTORIAL, value);
  };

  const getCurrentState = () => {
    return getSDataFromStorage<number>(PolpickStorageKey.TUTORIAL);
  };

  return { tutorialState, updateState, nextStep, getCurrentState };
};
