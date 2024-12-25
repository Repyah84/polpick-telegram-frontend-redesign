import { boosterRecharge } from "../api/boosters/recharge";
import { useRevalidate } from "./revalidate";

export const useBoosts = () => {
  const revalidate = useRevalidate();

  const recharge = () => {
    boosterRecharge().then(() => {
      revalidate();
    });
  };

  return { recharge, revalidate };
};
