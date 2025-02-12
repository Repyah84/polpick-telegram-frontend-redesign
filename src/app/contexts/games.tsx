import { createContext, memo, ReactNode, useState } from "react";
import { PolPickSlotMachineSpin } from "../types/slot-machine/spin";
import { GameActionTime } from "../types/game-type";

export interface Game {
  readonly gameIsRun: GameActionTime;
  readonly slotIsRun: boolean;
  readonly predictResult: boolean | null;
  readonly slotsResult: PolPickSlotMachineSpin | null;
}

export interface GameState {
  game: Game;
  setGame: React.Dispatch<React.SetStateAction<Game>>;
}

export const GameStateContext = createContext<GameState | null>(null);

export const GameContext = memo(({ children }: { children: ReactNode }) => {
  const [game, setGame] = useState<Game>({
    slotIsRun: false,
    gameIsRun: null,
    slotsResult: null,
    predictResult: null,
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
