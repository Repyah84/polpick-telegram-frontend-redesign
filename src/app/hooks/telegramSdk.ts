import WebApp from "@twa-dev/sdk";
import { PolPickUserTelegram } from "../types/user/user-telegram";

export const useTelegramSdk = () => {
  const getPlatform = (): string => WebApp.platform;

  const openLink = (link: string) => WebApp.openLink(link);

  const openTelegramLink = (link: string) => WebApp.openTelegramLink(link);

  const getUser = () =>
    WebApp.initDataUnsafe.user satisfies PolPickUserTelegram | undefined;

  const getStartParam = () => WebApp.initDataUnsafe.start_param;

  const getInitialData = () => WebApp.initData;

  return {
    getPlatform,
    getUser,
    getInitialData,
    openLink,
    getStartParam,
    openTelegramLink,
  };
};
