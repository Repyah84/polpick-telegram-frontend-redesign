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

import style from "./Skin.module.scss";

export type SpineAnimationSource = Pick<
  SpinePlayerConfig,
  "skeleton" | "atlas"
>;

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly level: number;
  readonly skinLevel: number;
  readonly source: SpineAnimationSource;
  readonly offset?: number;
  readonly startAnimation?: PolpickSpineAnimations;
  readonly loop?: boolean;
  readonly updateLevel?: boolean;
  readonly finalAnimation?: null | PolpickSpineAnimations;
  readonly upgradeSkinLevelComplete?: () => void;
};

const SKIN_LEVEL_ADAPTER: {
  [ket: number]: { [key: number]: PolpickSpineSkins };
} = {
  1: {
    0: "1.Base",
    1: "2.Helmet_Upgrade",
    2: "3.Trouses_Upgrade",
    3: "4.Body_Upgrade",
    4: "5.Gloves_Upgrade",
    5: "6.Antene_Upgrade",
    6: "7.Helmet_Upgrade_Backpack",
  },
  2: {
    0: "0. Base skin",
    1: "1. Trousers upgrade",
    2: "2. Body upgrade + gloves",
    3: "3. Helmet upgrade",
    4: "4. Helmet upgrade",
    5: "5. Tail",
    6: "6. Backpack",
  },
};

export const SkinWidget = ({
  level,
  skinLevel,
  className,
  startAnimation = "idle",
  offset = 1,
  loop = true,
  updateLevel = false,
  finalAnimation = null,
  source,
  upgradeSkinLevelComplete,
  ...props
}: Props) => {
  const spinContainer = useRef(null);
  const animationSkinLevel = useRef<number>(skinLevel);
  const spinePlayer = useRef<SpinePlayer | null>(null);
  const finalAnimationRef = useRef<null | PolpickSpineAnimations>(null);

  const animationEventComplete = ({ animation }: TrackEntry) => {
    if (animation === null) {
      return;
    }

    const animationName = animation.name as PolpickSpineAnimations;

    if (animationName === "upgrade") {
      const currentSkinLevel = animationSkinLevel.current;
      const finalAnimation = finalAnimationRef.current;

      updateSkin(SKIN_LEVEL_ADAPTER[level][currentSkinLevel]);

      if (finalAnimation !== null) {
        updateAnimation(finalAnimation, false);

        return;
      }

      updateAnimation("idle", true);
    }

    if (animationName === "landing") {
      updateAnimation("happy_idle", true);
    }

    if (animationName === "fly" || animationName === "level up") {
      if (upgradeSkinLevelComplete !== undefined) {
        upgradeSkinLevelComplete();
      }
    }
  };

  const playerSuccess = (player: SpinePlayer) => {
    player?.animationState?.setEmptyAnimation(0);

    updateAnimation(startAnimation, loop);

    updateSkin(SKIN_LEVEL_ADAPTER[level][skinLevel]);

    player.animationState?.addListener({
      complete: animationEventComplete,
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

    console.log("Sours", source);

    spinePlayer.current = new SpinePlayer(spinContainer.current, {
      skeleton: source.skeleton,
      atlas: source.atlas,
      preserveDrawingBuffer: true,
      showControls: false,
      showLoading: false,
      alpha: true,
      backgroundColor: "#00000000",
      viewport: {
        padBottom: "-70%",
        padLeft: "50%",
        padRight: "50%",
      },
      success: playerSuccess,
    });

    return () => {
      if (spinePlayer.current === null) {
        return;
      }

      spinePlayer.current.animationState?.removeListener({
        complete: animationEventComplete,
      });

      spinePlayer.current.dispose();

      spinePlayer.current = null;
    };
  }, [level]);

  useEffect(() => {
    if (skinLevel !== animationSkinLevel.current) {
      updateAnimation("upgrade", false);

      animationSkinLevel.current = skinLevel;
    }

    if (updateLevel) {
      updateAnimation("level up", false);
    }

    finalAnimationRef.current = finalAnimation;
  }, [skinLevel, updateLevel, finalAnimation]);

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
