import { useContext } from "react";
import { TutorialStateContext } from "../contexts/tutorial";
import { TutorialState } from "../types/tutorial";

export const useTutorial = () => {
  const context = useContext(TutorialStateContext);

  if (context === null) {
    throw new Error("Tutorial context i not provide");
  }

  const { tutorialState, setTutorialState } = context;

  const updateState = (value: TutorialState) => {
    setTutorialState(value);
  };

  return { tutorialState, updateState };
};
