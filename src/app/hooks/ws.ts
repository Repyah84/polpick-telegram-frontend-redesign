import useWebSocket, { ReadyState } from "react-use-websocket";
import { ws } from "../const/ws-url";
import { WsSubscriptions } from "../types/ws/subscriptions";
import { useEffect, useMemo } from "react";

export const useWs = (
  userId: number | undefined,
  ...subscriptions: Array<WsSubscriptions>
) => {
  const params = new URLSearchParams();

  if (userId) {
    params.append("userId", userId.toString());
  }

  if (subscriptions && subscriptions.length > 0) {
    params.append("subscriptions", JSON.stringify(subscriptions));
  }

  const {
    getWebSocket,
    lastMessage,
    readyState,
    sendMessage,
    sendJsonMessage,
  } = useWebSocket(`${ws}?${params.toString()}`, {
    shouldReconnect: () => true,
  });

  const wsStateConnection = useMemo(() => {
    return {
      [ReadyState.CONNECTING]: "Connecting",
      [ReadyState.OPEN]: "Open",
      [ReadyState.CLOSING]: "Closing",
      [ReadyState.CLOSED]: "Closed",
      [ReadyState.UNINSTANTIATED]: "Uninstantiated",
    }[readyState];
  }, [readyState]);

  useEffect(() => {
    console.log("wsStateConnection", wsStateConnection);
  }, [wsStateConnection]);

  const closeConnection = () => {
    getWebSocket()?.close();
  };

  return {
    lastMessage,
    wsStateConnection,
    sendMessage,
    sendJsonMessage,
    closeConnection,
  };
};
