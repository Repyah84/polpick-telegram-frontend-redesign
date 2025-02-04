import { WsSubscriptions } from "../types/ws/subscriptions";
import { useContext, useEffect, useState } from "react";
import { WebsocketsContextProvider } from "../contexts/websockets";
import { PolPickWsEvenType } from "../types/ws/event.enum";

interface WsMessageSendData {
  event: PolPickWsEvenType;
  data: Record<string, unknown>;
}

export const useWs = () => {
  const websocketsContext = useContext(WebsocketsContextProvider);

  if (websocketsContext === null) {
    throw new Error("Websockets context not defined");
  }

  const [lastMessage, setLastMessage] = useState<MessageEvent<unknown> | null>(
    null
  );
  const { websocket } = websocketsContext;

  useEffect(() => {
    console.log({ websocket });
    if (websocket === null) {
      return;
    }

    setLastMessage(websocket.lastMessage);
  }, [websocket?.lastMessage]);

  const changeSubscriptions = (
    eventType: PolPickWsEvenType.SUBSCRIBE | PolPickWsEvenType.UNSUBSCRIBE,
    subscriptions: Array<WsSubscriptions>
  ) => {
    if (websocket === null) {
      return;
    }

    websocket.sendMessage(
      JSON.stringify({
        event: eventType,
        data: {
          userId: "391751017",
          subscriptions,
        },
      })
    );
  };

  const sendMessage = (data: WsMessageSendData) => {
    if (websocket === null) {
      return;
    }

    websocket.sendMessage(JSON.stringify(data));
  };

  return {
    changeSubscriptions,
    lastMessage,
    sendMessage,
    websocket,
  };
};
