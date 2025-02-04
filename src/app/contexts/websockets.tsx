import WebApp from "@twa-dev/sdk";
import useWebSocket, { ReadyState } from "react-use-websocket";
import { WebSocketHook } from "react-use-websocket/dist/lib/types";
import { createContext, ReactNode, useEffect, useMemo, useState } from "react";

import { PolPickWsEvenType } from "../types/ws/event.enum";

import { ws } from "../const/ws-url";
import { WsSubscriptions } from "../types/ws/subscriptions";

const INITIAL_WEBSOCKET: WsSubscriptions = "user_state";

export interface WebsocketContextProperties extends WebSocketHook<unknown> {
  changeSubscriptions: (
    eventType: PolPickWsEvenType.SUBSCRIBE | PolPickWsEvenType.UNSUBSCRIBE,
    subscriptions: Array<WsSubscriptions>
  ) => void;
  wsStateConnection: string;
}

export const WebsocketsContextProvider =
  createContext<WebsocketContextProperties | null>(null);

export const WebsocketsContext = ({ children }: { children: ReactNode }) => {
  const userId = WebApp.initDataUnsafe.user?.id as number;
  const params = new URLSearchParams();
  params.append("userId", `${userId}`);
  params.append("subscriptions", JSON.stringify([INITIAL_WEBSOCKET]));
  const wsHook = useWebSocket(`${ws}?${params.toString()}`, {
    shouldReconnect: () => true,
  });
  const [websocket, setWebsocket] = useState<WebSocketHook<unknown>>(wsHook);

  const wsStateConnection = useMemo(() => {
    return {
      [ReadyState.CONNECTING]: "Connecting",
      [ReadyState.OPEN]: "Open",
      [ReadyState.CLOSING]: "Closing",
      [ReadyState.CLOSED]: "Closed",
      [ReadyState.UNINSTANTIATED]: "Uninstantiated",
    }[websocket.readyState];
  }, [websocket.readyState]);

  useEffect(() => {
    if (websocket.readyState === ReadyState.OPEN) {
      setWebsocket(wsHook);
    }

    console.log("Websockets state: ", websocket.readyState);
  }, [websocket.readyState]);

  const changeSubscriptions = (
    eventType: PolPickWsEvenType.SUBSCRIBE | PolPickWsEvenType.UNSUBSCRIBE,
    subscriptions: Array<WsSubscriptions>
  ) => {
    wsHook.sendMessage(
      JSON.stringify({
        event: eventType,
        data: {
          userId: userId.toString(),
          subscriptions,
        },
      })
    );
  };

  return (
    <WebsocketsContextProvider.Provider
      value={{
        ...wsHook,
        changeSubscriptions,
        wsStateConnection,
      }}
    >
      {children}
    </WebsocketsContextProvider.Provider>
  );
};
