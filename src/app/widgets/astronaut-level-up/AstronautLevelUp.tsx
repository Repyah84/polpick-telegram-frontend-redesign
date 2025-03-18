import * as Phaser from "phaser";
import * as spine from "@esotericsoftware/spine-phaser";

import { DetailedHTMLProps, HTMLAttributes, useEffect, useRef } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { AstronautLevelUp } from "../../models/phaser-astronaut-level-up";
import { SKIN_LEVEL_UPGRADE_CONFIG } from "../../configs/spine-skin-level-upgrade";
import { PolpickSpineAnimations } from "../../types/spine-animations/animations";
import { SpineAnimationEffects } from "../../types/spine-animations/animation-effects";
import { AstronautAnimations } from "../../types/spine-animations/animations-type";

import style from "./AstronautLevelUp.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly level: number;
  readonly skinLevel: number;
  readonly hasMaxLevel: boolean;
  readonly startAnimation: PolpickSpineAnimations;
  readonly delay?: number;
  readonly addAnimation: AstronautAnimations | null;
  readonly animationEnd?: (entry: spine.TrackEntry) => void;
  readonly isReadyToUpdate?: () => void;
};

export const AstronautLevelUpWidget = ({
  level,
  skinLevel,
  hasMaxLevel,
  startAnimation,
  addAnimation,
  delay = 450,
  className,
  animationEnd,
  isReadyToUpdate,
  ...props
}: Props) => {
  const phaserContainer = useRef<HTMLDivElement | null>(null);
  const phaser = useRef<Phaser.Game | null>(null);

  const animationStart = (entry: spine.TrackEntry) => {
    if (entry.animation === null || phaser.current === null) {
      return;
    }

    const game = phaser.current;

    const scene = game.scene.getScene("AstronautLevelUp");

    if (scene === undefined || !(scene instanceof AstronautLevelUp)) {
      return null;
    }

    if (entry.animation.name === SpineAnimationEffects.LEVEL_UP_EFFECT) {
      const { heroNextLevel, hero } = scene;

      if (heroNextLevel === null) {
        return;
      }

      scene.add.existing(heroNextLevel);

      hero.destroy();

      heroNextLevel.animationState.setAnimation(
        0,
        PolpickSpineAnimations.IDLE_NO_SHADOW,
        true
      );

      setSkin(SKIN_LEVEL_UPGRADE_CONFIG[level + 1][0], heroNextLevel);
    }
  };

  const animationEndEvent = (entry: spine.TrackEntry) => {
    if (animationEnd !== undefined) {
      animationEnd(entry);
    }
  };

  const setSkin = (skinName: string, game: spine.SpineGameObject) => {
    const skeletonData = game.skeleton.data;
    const skin = skeletonData.findSkin(skinName);

    if (skin === null) {
      console.error(`User ${level} skin ${skinLevel} not fond`);

      return;
    }

    game.skeleton.setSkin(skin);
    game.skeleton.setToSetupPose();
  };

  const createEvent = (scene: Phaser.Scene) => {
    const textureHero = scene.spine.getAtlas("hero-atlas").pages[0].texture;

    if (textureHero !== null) {
      textureHero.setFilters(
        spine.TextureFilter.MipMapLinearLinear,
        spine.TextureFilter.MipMapLinearLinear
      );
    }

    if (!hasMaxLevel) {
      const textureHeroNext = scene.spine.getAtlas("hero-next-level-atlas")
        .pages[0].texture;

      if (textureHeroNext !== null) {
        textureHeroNext.setFilters(
          spine.TextureFilter.MipMapLinearLinear,
          spine.TextureFilter.MipMapLinearLinear
        );
      }
    }

    if (scene !== undefined && scene instanceof AstronautLevelUp) {
      const { hero, effectsSmoke, effects } = scene;

      hero.animationState.addListener({
        end: animationEndEvent,
      });

      effects.animationState.addListener({
        start: animationStart,
      });

      if (startAnimation === PolpickSpineAnimations.LENDING) {
        hero.animationState.addAnimation(
          0,
          PolpickSpineAnimations.LENDING,
          false
        );
        hero.animationState.addAnimation(
          0,
          PolpickSpineAnimations.HAPPY_IDLE,
          true
        );

        effectsSmoke.animationState.setEmptyAnimation(0);
        effectsSmoke.animationState.addAnimation(
          0,
          SpineAnimationEffects.SMOKE_FX,
          false,
          1
        );
      } else {
        hero.animationState.addAnimation(
          0,
          PolpickSpineAnimations.HAPPY_IDLE,
          true
        );
      }

      setSkin(SKIN_LEVEL_UPGRADE_CONFIG[level][skinLevel], hero);

      if (isReadyToUpdate !== undefined) {
        isReadyToUpdate();
      }
    }
  };

  const levelUp = () => {
    const game = phaser.current;

    if (game === null) {
      return null;
    }

    const scene = game.scene.getScene("AstronautLevelUp");

    if (scene === undefined || !(scene instanceof AstronautLevelUp)) {
      return null;
    }

    const hero = scene.hero;
    const effectLevelUp = scene.effects;

    hero.animationStateData.setMix(
      PolpickSpineAnimations.HAPPY_IDLE,
      PolpickSpineAnimations.LEVEL_UP,
      0.2
    );

    hero.animationStateData.setMix(
      PolpickSpineAnimations.LEVEL_UP,
      PolpickSpineAnimations.HAPPY_IDLE,
      1
    );

    hero.animationState.setAnimation(0, PolpickSpineAnimations.LEVEL_UP, false);

    effectLevelUp.animationState.setEmptyAnimation(0);
    effectLevelUp.animationState.addAnimation(
      0,
      SpineAnimationEffects.LEVEL_UP_EFFECT,
      false,
      1.2
    );
    effectLevelUp.setDepth(5);
  };

  useEffect(() => {
    if (phaserContainer.current === null) {
      return;
    }

    const astronaut = new AstronautLevelUp(level, hasMaxLevel);

    const config: Phaser.Types.Core.GameConfig = {
      height: 450,
      width: 435,
      type: Phaser.AUTO,
      scene: [astronaut],
      transparent: true,
      parent: phaserContainer.current,
      callbacks: {
        postBoot: (game: Phaser.Game) => {
          const scene: Phaser.Scene = game.scene.getScene("AstronautLevelUp");

          scene.events.on(Phaser.Scenes.Events.CREATE, createEvent);
        },
      },
      plugins: {
        scene: [
          {
            key: "spine.SpinePlugin",
            plugin: spine.SpinePlugin,
            mapping: "spine",
          },
        ],
      },
    };

    const timer = setTimeout(() => {
      phaser.current = new Phaser.Game(config);
    }, delay);

    return () => {
      clearTimeout(timer);

      if (phaser.current === null) {
        return;
      }

      const scene = phaser.current.scene.getScene("AstronautLevelUp");
      scene.events.off(Phaser.Scenes.Events.CREATE, createEvent);

      if (scene instanceof AstronautLevelUp && scene.hero) {
        scene.hero.animationState.removeListener({
          end: animationEndEvent,
        });

        scene.effects.animationState.removeListener({
          start: animationStart,
        });
      }

      phaser.current.destroy(true);

      phaser.current = null;
    };
  }, []);

  useEffect(() => {
    if (addAnimation === null || phaser.current === null) {
      return;
    }

    if (addAnimation === "levelUp") {
      levelUp();
    }
  }, [addAnimation]);

  return (
    <div
      ref={phaserContainer}
      className={mergeClassNames(style.astronautLevelUpWidget, className)}
      {...props}
    />
  );
};
