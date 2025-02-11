import { createContext, memo, ReactNode, useState } from "react";
import { PolPickSlotMachineSpin } from "../types/slot-machine/spin";

export interface Game {
  readonly gameIsRun: boolean;
  readonly slotIsRun: boolean;
  readonly slotsResult: PolPickSlotMachineSpin | null;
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
    slotsResult: null,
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
