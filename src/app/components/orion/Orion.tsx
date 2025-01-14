import { CSSProperties, DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";

import style from "./Orion.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly orionType: "sm" | "lg" | "multi";
  readonly orionColor:
    | "white"
    | "blue"
    | "darkBlue"
    | "green"
    | "orangeLight"
    | "greenDark";
  readonly orionOpacity?: number;
};

export const OrionComponent = ({
  orionColor,
  orionType,
  className,
  orionOpacity = 0.5,
  ...props
}: Props) => {
  const isMulti = orionType === "multi";

  return (
    <div
      {...props}
      style={
        {
          "--polpick-orion-opacity": orionOpacity,
        } as CSSProperties
      }
      has-color={orionColor}
      className={mergeClassNames(style.orionComponent, className)}
    >
      {(isMulti || orionType === "lg") && (
        <div className={mergeClassNames(style.orion, style.jg)}>
          <svg
            className={style.svg}
            viewBox="0 0 437 437"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className={style.svgPath}
              d="M218.5 0L224.347 174.091L275.052 7.44521L235.641 177.117L327.75 29.2735L245.768 182.964L373.003 63.9972L254.036 191.232L407.727 109.25L259.883 201.359L429.555 161.948L262.909 212.653L437 218.5L262.909 224.347L429.555 275.052L259.883 235.641L407.727 327.75L254.036 245.768L373.003 373.003L245.768 254.036L327.75 407.727L235.641 259.883L275.052 429.555L224.347 262.909L218.5 437L212.653 262.909L161.948 429.555L201.359 259.883L109.25 407.727L191.232 254.036L63.9972 373.003L182.964 245.768L29.2735 327.75L177.117 235.641L7.44521 275.052L174.091 224.347L0 218.5L174.091 212.653L7.44521 161.948L177.117 201.359L29.2735 109.25L182.964 191.232L63.9972 63.9972L191.232 182.964L109.25 29.2735L201.359 177.117L161.948 7.44521L212.653 174.091L218.5 0Z"
            />
          </svg>
        </div>
      )}

      {(isMulti || orionType === "sm") && (
        <div
          is-multi={isMulti.toString()}
          className={mergeClassNames(style.orion, style.sm)}
        >
          <svg
            className={style.svg}
            viewBox="0 0 226 226"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className={style.svgPath}
              d="M112.754 0L117.263 90.0833L155.903 8.58286L125.595 93.5346L192.483 33.0248L131.973 99.9119L216.924 69.6047L135.424 108.244L225.507 112.754L135.424 117.263L216.924 155.903L131.973 125.595L192.483 192.483L125.595 131.973L155.903 216.924L117.263 135.424L112.754 225.507L108.244 135.424L69.6047 216.924L99.9119 131.973L33.0248 192.483L93.5346 125.595L8.58286 155.903L90.0833 117.263L0 112.754L90.0833 108.244L8.58286 69.6047L93.5346 99.9119L33.0248 33.0248L99.9119 93.5346L69.6047 8.58286L108.244 90.0833L112.754 0Z"
            />
          </svg>
        </div>
      )}
    </div>
  );
};
