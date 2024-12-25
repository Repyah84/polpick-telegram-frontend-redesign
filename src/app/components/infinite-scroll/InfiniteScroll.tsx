import { useEffect, useRef, type ReactNode } from "react";
import { useInteractionObserver } from "../../hooks/intersection-observer";

import style from "./InfiniteScroll.module.scss";

interface Props {
  readonly children: ReactNode;
  readonly observeOffset?: number;
  readonly repeatWhen?: { value: boolean };
  readonly observerEventFn: () => void;
}

export const InfiniteScroll = ({
  children,
  observerEventFn,
  repeatWhen,
  observeOffset = 1,
}: Props) => {
  const ref = useRef(null);

  const entry = useInteractionObserver(ref);

  useEffect(() => {
    if (entry || (entry && repeatWhen && repeatWhen.value)) {
      observerEventFn();
    }
  }, [entry, repeatWhen]);

  return (
    <div className={style.infiniteScroll}>
      <div className={style.content}>{children}</div>

      <div
        style={{
          height: `${observeOffset}px`,
        }}
        className={style.observer}
        ref={ref}
      />
    </div>
  );
};
