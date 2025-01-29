import {
  createContext,
  Dispatch,
  memo,
  ReactNode,
  SetStateAction,
  useState,
} from "react";
import { PolPickQuests } from "../types/quest/quests";

export interface ContextState {
  quests: PolPickQuests | null;
  setQuests: Dispatch<SetStateAction<PolPickQuests | null>>;
}

export const QuestStateContext = createContext<ContextState | null>(null);

export const QuestContext = memo(({ children }: { children: ReactNode }) => {
  const [quests, setQuests] = useState<PolPickQuests | null>(null);

  return (
    <QuestStateContext.Provider
      value={{
        quests,
        setQuests,
      }}
    >
      {children}
    </QuestStateContext.Provider>
  );
});
