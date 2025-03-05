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

    const wsUrl = () => {
      const params = new URLSearchParams();
      params.append("userId", `${user.id}`);

      return `${ws}?${params.toString()}`;
    };

    const { lastMessage, readyState, sendMessage } = useWebSocket(wsUrl(), {
      share: true,
      shouldReconnect: (event) => {
        console.log("CLOS EVENT", event);

        return true;
      },
      heartbeat: {
        interval: 30000,
        message: JSON.stringify({ event: PolPickWsEvenType.PING }),
      },
    });

    const changeSubscriptions = (
      eventType: PolPickWsEvenType.SUBSCRIBE | PolPickWsEvenType.UNSUBSCRIBE,
      subscriptions: Array<WsSubscriptions>
    ) => {
      sendMessage(
        JSON.stringify({
          event: eventType,
          data: {
            userId: `${user.id}`,
            subscriptions,
          },
        })
      );
    };

    const subscribe = (subscriptions: Array<WsSubscriptions>) => {
      const subscriptionsBuffer: WsSubscriptions[] = [];

      for (const subscription of subscriptions) {
        if (!handleSubscriptions.current.includes(subscription)) {
          subscriptionsBuffer.push(subscription);
        }
      }

      handleSubscriptions.current = [
        ...handleSubscriptions.current,
        ...subscriptions,
      ];

      if (subscriptionsBuffer.length === 0) {
        return;
      }

      changeSubscriptions(PolPickWsEvenType.SUBSCRIBE, subscriptionsBuffer);
    };

    const unsubscribe = (subscriptions: Array<WsSubscriptions>) => {
      const subscriptionsBuffer: WsSubscriptions[] = [];

      const subscriptionsCache = handleSubscriptions.current;

      for (const subscription of subscriptions) {
        const index = subscriptionsCache.findIndex(
          (readySubscription) => readySubscription === subscription
        );

        if (index !== -1) {
          subscriptionsCache.splice(index, 1);
        }
      }

      for (const subscription of subscriptions) {
        if (!subscriptionsCache.includes(subscription)) {
          subscriptionsBuffer.push(subscription);
        }
      }

      handleSubscriptions.current = subscriptionsCache;

      if (subscriptionsBuffer.length === 0) {
        return;
      }

      changeSubscriptions(PolPickWsEvenType.UNSUBSCRIBE, subscriptionsBuffer);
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
