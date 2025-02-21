import {
  CSSProperties,
  DetailedHTMLProps,
  memo,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { UIMatch, useMatches, useOutlet } from "react-router-dom";
import { mergeClassNames } from "../../libs/spinner/utils";
import { isObject } from "../../utils/is-object";

import style from "./ViewTransition.module.scss";

interface RouterMatch {
  readonly pathname: string;
  readonly pathnameBase: string;
  readonly route: {
    readonly id: string;
    readonly element: JSX.Element;
    readonly path: string;
  };
}

type Props = DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly matchesLevel: number;
};

const TRANSITION_TIME = 400;

const getMatches = (
  matchesLevel: number,
  data: unknown
): RouterMatch | null => {
  if (isObject(data) && data !== null) {
    if ("matches" in data && "outlet" in data) {
      const matches = data.matches as RouterMatch[];

      if (matches.length === matchesLevel) {
        return matches[matches.length - 1];
      }

      return getMatches(matchesLevel, data.outlet);
    }

    if ("routeContext" in data) {
      return getMatches(matchesLevel, data.routeContext);
    }

    if ("props" in data) {
      return getMatches(matchesLevel, data.props);
    }

    if ("children" in data) {
      return getMatches(matchesLevel, data.children);
    }
  }

  return null;
};

export const VewTransition = memo(
  ({ matchesLevel, className, ...props }: Props) => {
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const outlet = useOutlet();
    const matches = useMatches();

    const [elementList, setElementList] = useState<RouterMatch[]>([]);
    const [matchesState, setMatchesState] = useState<
      UIMatch<unknown, unknown>[] | null
    >(null);

    const offset = useMemo(() => {
      if (elementList.length < 2) {
        return -1;
      }

      const firstId = elementList[0].route.id.split("-");
      const secondId = elementList[1].route.id.split("-");

      return firstId[firstId.length - 1] > secondId[secondId.length - 1]
        ? -1
        : 1;
    }, [elementList]);

    useEffect(() => {
      const currentMatchesLevel = changeMatches(matches);

      if (currentMatchesLevel !== matchesLevel) {
        return;
      }

      addCurrentView(outlet);

      setMatchesState(matches);
    }, [matches]);

    useEffect(() => {
      startTransition();

      return () => {
        clearTimer();
      };
    }, [elementList]);

    const changeMatches = (currentMatches: UIMatch<unknown, unknown>[]) => {
      if (matchesState === null) {
        return matchesLevel;
      }

      let index = 0;

      for (const match of currentMatches) {
        if (match.id !== matchesState[index]?.id) {
          return index + 1;
        }

        index++;
      }

      return index;
    };

    const addCurrentView = (
      outlet: React.ReactElement<
        unknown,
        string | React.JSXElementConstructor<unknown>
      > | null
    ) => {
      setElementList((state) => {
        const match = getMatches(matchesLevel, outlet);

        if (
          match === null ||
          state.some(({ route: { id } }) => id === match.route.id)
        ) {
          return state;
        }

        return [...state, match];
      });
    };

    const removePreviousView = () => {
      setElementList((state) => {
        return [state[state.length - 1]];
      });
    };

    const startTransition = () => {
      timer.current = setTimeout(removePreviousView, TRANSITION_TIME);
    };

    const clearTimer = () => {
      if (timer.current === null) {
        return;
      }

      clearTimeout(timer.current);

      timer.current = null;
    };

    useEffect(() => {
      console.log("Updated elementList:", elementList);
    }, [elementList]);

    return (
      <div
        className={mergeClassNames(style.viewTransition, className)}
        style={
          {
            "--polpick-view-transition-offset": offset,
            "--polpick-view-transition-time": `${TRANSITION_TIME}ms`,
          } as CSSProperties
        }
        {...props}
      >
        {elementList.map(({ route: { id, element } }, index) => (
          <div
            key={id}
            has-transition={(elementList.length > 1).toString()}
            className={
              index === elementList.length - 1
                ? style.currentView
                : style.previousView
            }
          >
            {element}
          </div>
        ))}
      </div>
    );
  }
);
