import { SpinePlayer, SpinePlayerConfig } from "@esotericsoftware/spine-player";
import {
  CSSProperties,
  DetailedHTMLProps,
  HTMLAttributes,
  useEffect,
  useRef,
} from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { useSpineEffects } from "../../hooks/spine-effects";

import style from "./SpineEffects.module.scss";

export type SpineEffectsConfig = Pick<
  SpinePlayerConfig,
  "success" | "viewport"
>;

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly config?: SpineEffectsConfig;
  readonly offset?: number;
  readonly resetPlayer?: boolean;
  readonly spinePlayerReady?: (player: SpinePlayer) => void;
};

export const SpineEffectsWidget = ({
  config,
  offset = 1,
  resetPlayer = false,
  className,
  ...props
}: Props) => {
  const spinContainer = useRef(null);

  const spinePlayer = useRef<SpinePlayer | null>(null);

  const { resource } = useSpineEffects();

  useEffect(() => {
    if (
      spinContainer.current === null ||
      config === undefined ||
      resource === null
    ) {
      return;
    }

    const { atlas, image, skeleton } = resource;

    const playerConfig: SpinePlayerConfig = {
      skeleton: "LuckyRocket_effects.json",
      atlas: "LuckyRocket_effects.atlas.txt",
      rawDataURIs: {
        "LuckyRocket_effects.json": `data:application/json;base64,${skeleton}`,
        "LuckyRocket_effects.atlas.txt": `data:application/octet-stream;base64,${atlas}`,
        "LuckyRocket_effects.png": `data:image/png;base64,${image}`,
      },
      preserveDrawingBuffer: false,
      showControls: false,
      showLoading: false,
      alpha: true,
      backgroundColor: "#00000000",
      ...config,
    };

    spinePlayer.current = new SpinePlayer(spinContainer.current, playerConfig);

    return () => {
      if (spinePlayer.current === null) {
        return;
      }

      spinePlayer.current.dispose();

      spinePlayer.current = null;
    };
  }, [config, resource]);

  useEffect(() => {
    if (!spinContainer.current || !spinePlayer.current || !resetPlayer) {
      return;
    }

    spinePlayer.current.dispose();
  }, [resetPlayer]);

  return (
    <div
      ref={spinContainer}
      style={
        {
          "--polpick-spine-animation-offset": offset,
        } as CSSProperties
      }
      className={mergeClassNames(style.spineEffectsWidget, className)}
      {...props}
    />
  );
};
