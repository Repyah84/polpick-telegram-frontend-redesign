import {
  createContext,
  Dispatch,
  memo,
  ReactNode,
  SetStateAction,
  useState,
} from "react";

export interface ContextTutorial {
  tutorialState: number | null;
  setTutorialState: Dispatch<SetStateAction<number | null>>;
}

export const TutorialStateContext = createContext<ContextTutorial | null>(null);

export const TutorialContext = memo(({ children }: { children: ReactNode }) => {
  const [tutorialState, setTutorialState] = useState<number | null>(null);

  return (
    <TutorialStateContext.Provider value={{ tutorialState, setTutorialState }}>
      {children}
    </TutorialStateContext.Provider>
  );
});
