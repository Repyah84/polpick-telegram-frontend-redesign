import { useEffect, useState } from "react";
import { LuckySpinStatus } from "../types/store/lucky-spin-status";
import { storeGetLuckySpinStatus } from "../api/store/store-get-lucky-spin-status";

export const useLuckySpin = () => {
  const [luckySpinStatus, setLuckySpinStatus] =
    useState<LuckySpinStatus | null>(null);

  useEffect(() => {
    void storeGetLuckySpinStatus().then((response) => {
      if (response === null) {
        throw new Error("Lucky spin status is not valid");
      }

      setLuckySpinStatus(response);
    });
  }, []);

  return luckySpinStatus;
};
