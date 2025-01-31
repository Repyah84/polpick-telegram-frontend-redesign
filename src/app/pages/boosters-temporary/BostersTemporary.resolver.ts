import { getBoosters } from "../../api/boosters/get";
import { PolPickBoostersResponse } from "../../types/boosters/response";

export const BoostersTemporaryResolve =
  async (): Promise<PolPickBoostersResponse | null> => {
    try {
      const boostersResponse = await getBoosters();
      return boostersResponse;
    } catch (error) {
      console.error("Error fetching boosters:", error);
      return null;
    }
  };
