import { useContext } from "react";
import { Game, GameStateContext } from "../contexts/games";

export const useGames = () => {
  const context = useContext(GameStateContext);

  if (context === null) {
    throw new Error("Games context is not provide");
  }

  const {
    game: { gameIsRun, slotIsRun, slotsResult, predictResult },
    setGame,
  } = context;

  const updateGames = (value: Partial<Game>) => {
    setGame((state) => ({ ...state, ...value }));
  };

  return { gameIsRun, slotIsRun, slotsResult, predictResult, updateGames };
};
