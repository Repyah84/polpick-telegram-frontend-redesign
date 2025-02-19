import { useEffect, useState } from "react";
import { storeAutopilotStatus } from "../api/store/autopilot/status";
import { PolPickStoreAutoPilotStatus } from "../types/store/auto-pilot-status";

export const useAutopilot = () => {
  const [pending, setPending] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const [autopilotStatus, setAutopilotStatus] =
    useState<PolPickStoreAutoPilotStatus | null>(null);

  const getAutopilotStatus = () => {
    setPending(true);

    void storeAutopilotStatus()
      .then((response) => {
        if (response === null) {
          setError("Autopilot status id not valid");

          return;
        }

        setAutopilotStatus(response);
      })
      .finally(() => {
        setPending(false);
      });
  };

  useEffect(() => {
    getAutopilotStatus();
  }, []);

  return { autopilotStatus, getAutopilotStatus, pending, error };
};
