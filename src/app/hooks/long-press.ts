import { useRef, useState } from "react";

export interface ProvideUserEvent {
  onTouchStart: (e: React.MouseEvent | React.TouchEvent) => void;
  onTouchEnd: (e: React.MouseEvent | React.TouchEvent) => void;
  onMouseDown: (e: React.MouseEvent | React.TouchEvent) => void;
  onMouseUp: (e: React.MouseEvent | React.TouchEvent) => void;
}

interface UserLongPressResult {
  isLongPress: boolean;
  setIsLongPress: React.Dispatch<React.SetStateAction<boolean>>;
  handlers: ProvideUserEvent;
}

export const useLongPress = (delay: number): UserLongPressResult => {
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

  const [isLongPress, setIsLongPress] = useState(false);

  const startTimeRef = useRef<number>(0);

  const start = (e: React.MouseEvent | React.TouchEvent) => {
    const isIOSEvent =
      (e.type === "mousedown" || e.type === "mouseup") && isIOS;

    if (isIOSEvent) {
      return;
    }

    setIsLongPress(false);

    startTimeRef.current = Date.now();
  };

  const end = (e: React.MouseEvent | React.TouchEvent) => {
    const isIOSEvent =
      (e.type === "mousedown" || e.type === "mouseup") && isIOS;

    if (isIOSEvent) {
      return;
    }

    const date = Date.now();

    if (date - startTimeRef.current < delay) {
      return;
    }

    setIsLongPress((value) => !value);
  };

  return {
    isLongPress,
    setIsLongPress,
    handlers: {
      onTouchStart: start,
      onTouchEnd: end,
      onMouseDown: start,
      onMouseUp: end,
    },
  };
};
