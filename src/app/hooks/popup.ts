import { useContext, useState } from "react";
import { Popup, PopupStateContext, PopupType } from "../contexts/popup";
import { useTelegramSdk } from "./telegramSdk";
import { TelegramPlatforms } from "../types/telegram-platforms";

export const usePopup = (popupListData?: Popup[] | undefined) => {
  const context = useContext(PopupStateContext);

  if (!context) {
    throw new Error(
      "PopupStateContext must be used within a PopupContext provider"
    );
  }

  const { popup, setPopup, popupPosition, setPopupPosition } = context;

  const [loading, setLoading] = useState(false);
  const { getPlatform } = useTelegramSdk();
  const platform = getPlatform();
  const isAndroid = platform === TelegramPlatforms.ANDROID;

  const open = (value: PopupType): void => {
    const popup = popupListData?.find(({ type }) => type === value);

    if (popup === undefined) {
      return;
    }

    setPopup(() => ({ ...popup }));
  };

  const openPopup = (popup: Popup) => {
    setPopup(() => ({ ...popup }));
  };

  const close = (): void => {
    if (popup?.type === null) {
      return;
    }

    setPopup((popup) => ({ ...popup, type: null }));
  };

  const action = async (value?: unknown): Promise<void> => {
    if (popup === null) {
      return;
    }

    if (popup.action !== undefined) {
      setLoading(true);

      await popup.action(value);

      setLoading(false);
    }
  };

  const changePopupPosition = (position: "up" | "down") => {
    if (isAndroid) {
      return;
    }

    setPopupPosition(position === "up" ? "start" : "end");
  };

  return {
    popup,
    loading,
    open,
    close,
    action,
    setLoading,
    openPopup,
    changePopupPosition,
    popupPosition,
  };
};
