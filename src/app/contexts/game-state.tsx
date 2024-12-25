import { createContext, memo, ReactNode, useState } from "react";
import { PolPickSlotValue } from "../types/slot-machine/slot-value";

export type GameMultiplayer = Extract<
  PolPickSlotValue,
  "multiplier_2x" | "multiplier_3x" | "multiplier_5x"
>;
export interface Game {
  readonly gameIsRun: boolean;
  readonly slotIsRun: boolean;
  readonly hasMultiplayer: GameMultiplayer | null;
}

export interface GameState {
  game: Game;
  setGame: React.Dispatch<React.SetStateAction<Game>>;
}

export const GameStateContext = createContext<GameState | null>(null);

export const GameContext = memo(({ children }: { children: ReactNode }) => {
  const [game, setGame] = useState<Game>({
    gameIsRun: false,
    slotIsRun: false,
    hasMultiplayer: null,
  });

  return (
    <GameStateContext.Provider
      value={{
        game,
        setGame,
      }}
    >
      {children}
    </GameStateContext.Provider>
  );
});
