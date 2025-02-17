import { useEffect, useState } from "react";

import { storeGetLuckySpinStatus } from "../api/store/store-get-lucky-spin-status";

import { LuckySpinStatus } from "../types/store/lucky-spin-status";

export const useLuckySpin = () => {
  const [luckySpinStatus, setLuckySpinStatus] =
    useState<LuckySpinStatus | null>(null);

  const getLuckySpinStatus = () =>
    storeGetLuckySpinStatus().then((response) => {
      if (response === null) {
        throw new Error("Lucky spin status is not valid");
      }

      setLuckySpinStatus(response);
    });

  useEffect(() => {
    getLuckySpinStatus();
  }, []);

  return {
    getLuckySpinStatus,
    luckySpinStatus,
  };
};
