import { WsSubscriptions } from "../types/ws/subscriptions";
import { useContext, useEffect } from "react";
import { WebsocketsContextProvider } from "../contexts/websockets";
import { PolPickWsEvenType } from "../types/ws/event.enum";
import { ReadyState } from "react-use-websocket";

interface WsMessageSendData {
  event: PolPickWsEvenType;
  data: Record<string, unknown>;
}

export const useWs = (subscriptions: WsSubscriptions[]) => {
  const websocketsContext = useContext(WebsocketsContextProvider);

  if (websocketsContext === null) {
    throw new Error("Websockets context not defined");
  }

  const {
    websocket: { lastMessage, readyState, sendMessage, subscribe, unsubscribe },
  } = websocketsContext;

  useEffect(() => {
    const connectionStatus = {
      [ReadyState.CONNECTING]: "Connecting",
      [ReadyState.OPEN]: "Open",
      [ReadyState.CLOSING]: "Closing",
      [ReadyState.CLOSED]: "Closed",
      [ReadyState.UNINSTANTIATED]: "Uninstantiated",
    }[readyState];

    console.log(connectionStatus);

    if (readyState !== ReadyState.OPEN) {
      return;
    }

    subscribe(subscriptions);

    return () => {
      unsubscribe(subscriptions);
    };
  }, [readyState]);

  const inSendMessage = (data: WsMessageSendData) => {
    sendMessage(JSON.stringify(data));
  };

  return {
    readyState,
    lastMessage,
    inSendMessage,
  };
};
