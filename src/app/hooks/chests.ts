import { chestsExchange } from "../api/chests/exchange";
import { useRevalidate } from "./revalidate";

export const useChests = () => {
  const revalidate = useRevalidate();

  const exchange = (value: number) =>
    chestsExchange(value).then((response) => {
      revalidate();

      return response;
    });

  return { exchange };
};
