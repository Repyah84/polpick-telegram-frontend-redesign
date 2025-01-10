import {
  CSSProperties,
  DetailedHTMLProps,
  JSXElementConstructor,
  ReactElement,
  useEffect,
  useRef,
  useState,
} from "react";
import { useLocation, useMatch, useOutlet } from "react-router-dom";
import { VIEW_TRANSITION_INDX } from "./VewTransitionIndex";
import { mergeClassNames } from "../../libs/spinner/utils";

import style from "./ViewTransition.module.scss";

interface OutletData {
  readonly outlet: ReactElement<
    unknown,
    string | JSXElementConstructor<unknown>
  > | null;
  readonly path: string;
  readonly key: string;
  readonly index: number;
}

const TRANSITION_TIME = 300;

type Props = DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {};

export const VewTransition = ({ className, ...props }: Props) => {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const location = useLocation();
  const outlet = useOutlet();

  const [outletsList, setOutletsList] = useState<OutletData[]>([]);

  const match = useMatch(location.pathname);

  useEffect(() => {
    console.log("match", match);
  }, [match]);

  useEffect(() => {
    addCurrentView();

    startTransition();

    return () => {
      clearTimer();

      removePreviousView();
    };
  }, [location]);

  const addCurrentView = () => {
    setOutletsList((state) => {
      if (state.some(({ path }) => path === location.pathname)) {
        return state;
      }

      const index = VIEW_TRANSITION_INDX.get(location.pathname) || 0;

      return [
        ...state,
        {
          key: location.key,
          outlet,
          path: location.pathname,
          index,
        },
      ];
    });
  };

  const removePreviousView = () => {
    setOutletsList((state) => {
      if (state.length < 2) {
        return state;
      }

      state.shift();

      return [...state];
    });
  };

  const startTransition = () => {
    timer.current = setInterval(removePreviousView, TRANSITION_TIME);
  };

  const clearTimer = () => {
    if (timer.current === null) {
      return;
    }

    clearTimeout(timer.current);

    timer.current = null;
  };

  const offset =
    outletsList[outletsList.length - 1]?.index <
    outletsList[outletsList.length - 2]?.index
      ? -1
      : 1;

  return (
    <div
      style={
        {
          "--polpick-view-transition-offset": offset,
          "--polpick-view-transition-time": `${TRANSITION_TIME}ms`,
        } as CSSProperties
      }
      {...props}
      className={mergeClassNames(style.viewTransition, className)}
    >
      {outletsList.map(({ outlet, key }, index) => (
        <div
          key={key}
          has-transition={(outletsList.length > 1).toString()}
          className={
            index === outletsList.length - 1
              ? style.currentView
              : style.previousView
          }
        >
          {outlet}
        </div>
      ))}
    </div>
  );
};
