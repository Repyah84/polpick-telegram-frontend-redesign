import {
  createContext,
  Dispatch,
  memo,
  ReactNode,
  SetStateAction,
  useState,
} from "react";
import { TutorialState } from "../types/tutorial";

export interface ContextTutorial {
  tutorialState: TutorialState | null;
  setTutorialState: Dispatch<SetStateAction<TutorialState | null>>;
}

export const TutorialStateContext = createContext<ContextTutorial | null>(null);

export const TutorialContext = memo(({ children }: { children: ReactNode }) => {
  const [tutorialState, setTutorialState] = useState<TutorialState | null>(
    null
  );

  return (
    <TutorialStateContext.Provider value={{ tutorialState, setTutorialState }}>
      {children}
    </TutorialStateContext.Provider>
  );
});
