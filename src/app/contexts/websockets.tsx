import WebApp from "@twa-dev/sdk";
import useWebSocket, { ReadyState } from "react-use-websocket";
import { SendMessage } from "react-use-websocket/dist/lib/types";
import { createContext, memo, ReactNode, useRef } from "react";
import { ws } from "../const/ws-url";
import { PolPickWsEvenType } from "../types/ws/event.enum";
import { WsSubscriptions } from "../types/ws/subscriptions";

interface WebsocketActions {
  readonly lastMessage: MessageEvent<unknown> | null;
  readonly readyState: ReadyState;
  readonly sendMessage: SendMessage;
  readonly subscribe: (subscriptions: Array<WsSubscriptions>) => void;
  readonly unsubscribe: (subscriptions: Array<WsSubscriptions>) => void;
}

export interface WebsocketContextProperties {
  websocket: WebsocketActions;
}

export const WebsocketsContextProvider =
  createContext<WebsocketContextProperties | null>(null);

export const WebsocketsContext = memo(
  ({ children }: { children: ReactNode }) => {
    const handleSubscriptions = useRef<WsSubscriptions[]>([]);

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

    const changeSubscriptions = (
      eventType: PolPickWsEvenType.SUBSCRIBE | PolPickWsEvenType.UNSUBSCRIBE,
      subscriptions: Array<WsSubscriptions>
    ) => {
      sendMessage(
        JSON.stringify({
          event: eventType,
          data: {
            userId: user.id,
            subscriptions,
          },
        })
      );
    };

    const subscribe = (subscriptions: Array<WsSubscriptions>) => {
      const buffer: WsSubscriptions[] = [];

      for (const subscription of subscriptions) {
        if (!handleSubscriptions.current.includes(subscription)) {
          buffer.push(subscription);
        }
      }

      handleSubscriptions.current = [
        ...handleSubscriptions.current,
        ...subscriptions,
      ];

      if (buffer.length === 0) {
        return;
      }

      changeSubscriptions(PolPickWsEvenType.SUBSCRIBE, buffer);
    };

    const unsubscribe = (subscriptions: Array<WsSubscriptions>) => {
      const buffer: WsSubscriptions[] = [];

      const subscriptionsСache = handleSubscriptions.current;

      for (const subscription of subscriptions) {
        const index = subscriptionsСache.findIndex(
          (readySubscription) => readySubscription === subscription
        );

        if (index === -1) {
          return;
        }

        subscriptionsСache.splice(index, 1);
      }

      for (const subscription of subscriptions) {
        if (!subscriptionsСache.includes(subscription)) {
          buffer.push(subscription);
        }
      }

      handleSubscriptions.current = subscriptionsСache;

      if (buffer.length === 0) {
        return;
      }

      changeSubscriptions(PolPickWsEvenType.UNSUBSCRIBE, buffer);
    };

    return (
      <WebsocketsContextProvider.Provider
        value={{
          websocket: {
            lastMessage,
            readyState,
            subscribe,
            unsubscribe,
            sendMessage,
          },
        }}
      >
        {children}
      </WebsocketsContextProvider.Provider>
    );
  }
);
