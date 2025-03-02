import { useEffect, useState } from "react";
import { useTelegramSdk } from "./telegramSdk";
import { AppMode } from "../types/app-mode";
import { TelegramPlatforms } from "../types/telegram-platforms";

const mode = import.meta.env.MODE;

export const useAccess = () => {
  const [access, setAccess] = useState<null | boolean>(null);

  const { getPlatform } = useTelegramSdk();

  useEffect(() => {
    const platform = getPlatform();

    console.log("APP+MODE", mode);

    if (
      mode === AppMode.DEVELOPMENT ||
      mode === AppMode.STAGING ||
      mode === AppMode.TEST
    ) {
      setAccess(
        platform === TelegramPlatforms.IOS ||
          platform === TelegramPlatforms.ANDROID ||
          platform === TelegramPlatforms.TDESCTOPE ||
          platform === TelegramPlatforms.WEBA ||
          platform === TelegramPlatforms.MACOS ||
          platform === TelegramPlatforms.WEB
      );
    }

    if (mode === AppMode.PRODUCTION) {
      setAccess(
        platform === TelegramPlatforms.IOS ||
          platform === TelegramPlatforms.ANDROID
      );
    }
  }, [getPlatform]);

  return access;
};
