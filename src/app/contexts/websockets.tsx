import WebApp from "@twa-dev/sdk";
import useWebSocket, { ReadyState } from "react-use-websocket";
import { SendMessage } from "react-use-websocket/dist/lib/types";
import { createContext, memo, ReactNode, useEffect, useState } from "react";

import { ws } from "../const/ws-url";

interface WebsocketActions {
  readonly sendMessage: SendMessage;
  readonly lastMessage: MessageEvent<unknown> | null;
  readonly readyState: ReadyState;
  readonly userId: number;
}

export interface WebsocketContextProperties {
  websocket: WebsocketActions | null;
  setWebsocket: React.Dispatch<WebsocketActions | null>;
}

export const WebsocketsContextProvider =
  createContext<WebsocketContextProperties | null>(null);

export const WebsocketsContext = memo(
  ({ children }: { children: ReactNode }) => {
    const user = WebApp.initDataUnsafe.user;

    if (user === undefined) {
      throw new Error("User is not defined");
    }

    const params = new URLSearchParams();
    params.append("userId", `${user.id}`);

    const { lastMessage, readyState, sendMessage } = useWebSocket(
      `${ws}?${params.toString()}`,
      {
        shouldReconnect: () => true,
      }
    );

    const [websocket, setWebsocket] = useState<WebsocketActions | null>(null);

    useEffect(() => {
      if (readyState === ReadyState.OPEN) {
        setWebsocket({ lastMessage, readyState, sendMessage, userId: user.id });
      }

      console.log("Websockets state: ", readyState);
    }, [readyState]);

    useEffect(() => {
      console.log({ lastMessage });
    }, [lastMessage]);

    return (
      <WebsocketsContextProvider.Provider
        value={{
          websocket,
          setWebsocket,
        }}
      >
        {children}
      </WebsocketsContextProvider.Provider>
    );
  }
);
