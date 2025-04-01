import { useContext } from "react";
import { ViewportContextStateContext } from "../contexts/viewport";
import { useTelegramSdk } from "./telegramSdk";
import { TelegramPlatforms } from "../types/telegram-platforms";

export const useViewport = () => {
  const context = useContext(ViewportContextStateContext);

  if (!context) {
    throw new Error(
      "ViewportContextStateContext must be used within a PopupContext provider"
    );
  }

  const { popupPosition, setPopupPosition } = context;
  const { getPlatform } = useTelegramSdk();
  const platform = getPlatform();
  const isAndroid = platform === TelegramPlatforms.ANDROID;

  const changePopupPosition = (position: "up" | "down") => {
    if (isAndroid) {
      return;
    }

    setPopupPosition(position === "up" ? "start" : "end");
  };

  return {
    changePopupPosition,
    popupPosition,
  };
};
