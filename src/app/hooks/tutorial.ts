import { useContext } from "react";
import { TutorialStateContext } from "../contexts/tutorial";

export const useTutorial = () => {
  const context = useContext(TutorialStateContext);

  if (context === null) {
    throw new Error("Tutorial context i not provide");
  }

  const { tutorialState, setTutorialState } = context;

  const updateState = (value: number | null) => {
    setTutorialState(value);
  };

  const nextStep = () => {
    setTutorialState((state) => {
      if (state === null) {
        return 0;
      }

      return state + 1;
    });
  };

  return { tutorialState, updateState, nextStep };
};
