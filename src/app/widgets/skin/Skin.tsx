import {
  SpinePlayer,
  SpinePlayerConfig,
  TrackEntry,
} from "@esotericsoftware/spine-player";
import {
  useRef,
  useEffect,
  DetailedHTMLProps,
  HTMLAttributes,
  CSSProperties,
} from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { PolpickSpineAnimations } from "../../types/spine-animations/animations";
import { PolpickSpineSkins } from "../../types/spine-animations/skins";
import { SKIN_LEVEL_UPGRADE_CONFIG } from "../../configs/spine-skin-level-upgrade";
import { SpineAnimationSourceData } from "../../types/spine-animations/animation-source";

import style from "./Skin.module.scss";

//will remove

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly sources: SpineAnimationSourceData;
  readonly level: number;
  readonly skinLevel: number;
  readonly offset?: number;
  readonly startAnimation?: PolpickSpineAnimations;
  readonly loop?: boolean;
  readonly nextAnimation?: null | PolpickSpineAnimations;
  readonly viewport?: SpinePlayerConfig["viewport"];
  readonly resetPlayer?: boolean;
  readonly animationComplete?: (event: TrackEntry) => void;
  readonly animationStart?: (event: TrackEntry) => void;
  readonly spinePlayerReady?: (player: SpinePlayer) => void;
};

export const SkinWidget = ({
  level,
  skinLevel,
  className,
  startAnimation = "idle",
  offset = 1,
  loop = true,
  nextAnimation = null,
  sources,
  viewport,
  resetPlayer = false,
  animationComplete,
  animationStart,
  spinePlayerReady,
  ...props
}: Props) => {
  const spinContainer = useRef(null);
  const animationSkinLevel = useRef<number>(skinLevel);
  const spinePlayer = useRef<SpinePlayer | null>(null);

  const animationEventStart = (event: TrackEntry) => {
    if (animationStart !== undefined) {
      animationStart(event);
    }
  };

  const animationEventComplete = (event: TrackEntry) => {
    const { animation } = event;

    if (animationComplete !== undefined) {
      animationComplete(event);
    }

    if (animation === null) {
      return;
    }

    const animationName = animation.name as PolpickSpineAnimations;

    if (animationName === "upgrade") {
      const currentSkinLevel = animationSkinLevel.current;

      updateSkin(SKIN_LEVEL_UPGRADE_CONFIG[level][currentSkinLevel]);

      updateAnimation("idle", true);
    }

    if (animationName === "landing") {
      updateAnimation("happy_idle", true);
    }
  };

  const playerSuccess = (player: SpinePlayer) => {
    if (spinePlayerReady !== undefined) {
      spinePlayerReady(player);
    }

    console.log(player.skeleton?.data.skins);

    player?.animationState?.setEmptyAnimation(0);

    updateAnimation(startAnimation, loop);

    updateSkin(SKIN_LEVEL_UPGRADE_CONFIG[level][skinLevel]);

    player.animationState?.addListener({
      complete: animationEventComplete,
      start: animationEventStart,
    });
  };

  const updateSkin = (skinName: PolpickSpineSkins) => {
    spinePlayer.current?.skeleton?.setSkinByName(skinName);

    spinePlayer.current?.skeleton?.setSlotsToSetupPose();
  };

  const updateAnimation = (
    animationName: PolpickSpineAnimations,
    loop: boolean
  ) => {
    spinePlayer.current?.animationState?.setAnimation(1, animationName, loop);
  };

  useEffect(() => {
    if (spinContainer.current === null) {
      return;
    }

    spinePlayer.current = new SpinePlayer(spinContainer.current, {
      skeleton: sources.skeletonName,
      atlas: sources.atlasName,
      rawDataURIs: {
        [sources.skeletonName]: `data:application/json;base64,${sources.source.skeleton}`,
        [sources.atlasName]: `data:application/octet-stream;base64,${sources.source.atlas}`,
        [sources.imageName]: `data:image/png;base64,${sources.source.image}`,
      },
      preserveDrawingBuffer: true,
      showControls: false,
      showLoading: false,
      alpha: true,
      backgroundColor: "#00000000",
      viewport,
      success: playerSuccess,
    });

    return () => {
      if (spinePlayer.current === null) {
        return;
      }

      spinePlayer.current.animationState?.removeListener({
        complete: animationEventComplete,
        start: animationEventStart,
      });

      spinePlayer.current.dispose();

      spinePlayer.current = null;
    };
  }, [level, sources]);

  useEffect(() => {
    if (skinLevel !== animationSkinLevel.current) {
      updateAnimation("upgrade", false);

      animationSkinLevel.current = skinLevel;
    }

    if (nextAnimation !== null) {
      updateAnimation(nextAnimation, false);
    }
  }, [skinLevel, nextAnimation]);

  useEffect(() => {
    if (!spinContainer.current || !spinePlayer.current || !resetPlayer) {
      return;
    }

    spinePlayer.current.dispose();
  }, [resetPlayer]);

  return (
    <div
      style={
        {
          "--polpick-spine-animation-offset": offset,
        } as CSSProperties
      }
      ref={spinContainer}
      className={mergeClassNames(style.skinWidget, className)}
      {...props}
    />
  );
};
