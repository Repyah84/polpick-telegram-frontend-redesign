import { DetailedHTMLProps, HTMLAttributes, useEffect, useRef } from "react";
import { useInteractionObserver } from "../../hooks/intersection-observer";
import { mergeClassNames } from "../../libs/spinner/utils";

import style from "./InfiniteScroll.module.scss";

interface Props
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  readonly observeOffset?: number;
  readonly repeatWhen?: { value: boolean };
  readonly observerEventFn: () => void;
}

export const InfiniteScroll = ({
  children,
  repeatWhen,
  className,
  observeOffset = 1,
  observerEventFn,
  ...props
}: Props) => {
  const ref = useRef(null);

  const entry = useInteractionObserver(ref);

  useEffect(() => {
    if (entry || (entry && repeatWhen && repeatWhen.value)) {
      observerEventFn();
    }
  }, [entry, repeatWhen]);

  return (
    <div
      className={mergeClassNames(style.infiniteScroll, className)}
      {...props}
    >
      {children}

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
