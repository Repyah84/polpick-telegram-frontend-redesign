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

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly level: number;
  readonly skinLevel: number;
  readonly maxLevelSkin: number;
  readonly offset?: number;
  readonly startAnimation?: PolpickSpineAnimations;
  readonly loop?: boolean;
  readonly updateLevel?: boolean;
  readonly upgradeSkinLevelComplete: () => void;
};

const SKIN_LEVEL_ADAPTER: {
  [ket: number]: { [key: number]: PolpickSpineSkins };
} = {
  1: {
    1: "1.Base",
    2: "2.Helmet_Upgrade",
    3: "3.Trouses_Upgrade",
    4: "4.Body_Upgrade",
    5: "5.Gloves_Upgrade",
    6: "6.Antene_Upgrade",
    7: "7.Helmet_Upgrade_Backpack",
  },
  2: {
    1: "0. Base skin",
    2: "1. Trousers upgrade",
    3: "2. Body upgrade + gloves",
    4: "3. Helmet upgrade",
    5: "4. Helmet upgrade",
    6: "5. Tail",
    7: "6. Backpack",
  },
};

export const SkinWidget = ({
  level,
  skinLevel,
  className,
  maxLevelSkin,
  startAnimation = "idle",
  offset = 1,
  loop = true,
  updateLevel = false,
  upgradeSkinLevelComplete,
  ...props
}: Props) => {
  const spinContainer = useRef(null);
  const animationSkinLevel = useRef<number>(skinLevel);
  const spinePlayer = useRef<SpinePlayer | null>(null);

  const animationEventComplete = ({ animation }: TrackEntry) => {
    if (animation === null) {
      return;
    }

    const animationName = animation.name as PolpickSpineAnimations;

    if (animationName === "upgrade") {
      const currentSkinLevel = animationSkinLevel.current;

      updateSkin(SKIN_LEVEL_ADAPTER[level][currentSkinLevel]);

      if (maxLevelSkin === currentSkinLevel) {
        updateAnimation("fly", false);

        return;
      }

      updateAnimation("idle", true);
    }

    if (animationName === "landing") {
      updateAnimation("happy_idle", true);
    }

    if (animationName === "fly" || animationName === "level up") {
      upgradeSkinLevelComplete();
    }
  };

  const playerSuccess = (player: SpinePlayer) => {
    spinePlayer.current?.animationState?.setEmptyAnimation(0);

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

    let resource: Pick<SpinePlayerConfig, "skeleton" | "atlas"> = {
      skeleton: "/LuckyRocket_Character_Astronaut.json",
      atlas: "/LuckyRocket_Character_Astronaut.atlas.txt",
    };

    if (level > 1) {
      resource = {
        skeleton: "/LuckyRocket_Character_Cat.json",
        atlas: "/LuckyRocket_Character_Cat.atlas.txt",
      };
    }

    spinePlayer.current = new SpinePlayer(spinContainer.current, {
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
      ...resource,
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
    animationSkinLevel.current = skinLevel;

    updateAnimation("upgrade", false);
  }, [skinLevel]);

  useEffect(() => {
    if (updateLevel) {
      updateAnimation("level up", false);
    }
  }, [updateLevel]);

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
