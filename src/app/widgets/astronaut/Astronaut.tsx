import * as Phaser from "phaser";
import * as spine from "@esotericsoftware/spine-phaser";

import { DetailedHTMLProps, HTMLAttributes, useEffect, useRef } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { Astronaut } from "../../models/phaser-astronaut";
import { PolpickSpineAnimations } from "../../types/spine-animations/animations";
import { SKIN_LEVEL_UPGRADE_CONFIG } from "../../configs/spine-skin-level-upgrade";
import { SpineAnimationEffects } from "../../types/spine-animations/animation-effects";
import { AstronautAnimations } from "../../types/spine-animations/animations-type";

import style from "./Astronaut.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly level: number;
  readonly skinLevel: number;
  readonly addAnimation: AstronautAnimations | null;
  readonly delay?: number;
  readonly animationEnd?: (entry: spine.TrackEntry) => void;
};

export const AstronautWidget = ({
  level,
  skinLevel,
  addAnimation,
  delay = 450,
  className,
  animationEnd,
  ...props
}: Props) => {
  const phaserContainer = useRef<HTMLDivElement | null>(null);
  const phaser = useRef<Phaser.Game | null>(null);
  const currentSkinLevel = useRef<number>(skinLevel);

  const animationEndEvent = (entry: spine.TrackEntry) => {
    if (animationEnd !== undefined) {
      animationEnd(entry);
    }

    if (entry.animation === null || phaser.current === null) {
      return;
    }

    const scene = phaser.current.scene.getScene("Astronaut");

    if (scene === undefined || !(scene instanceof Astronaut)) {
      return;
    }

    const hero = scene.hero;

    const animationName = entry.animation.name;

    if (animationName === PolpickSpineAnimations.UPGRADE) {
      setSkin(SKIN_LEVEL_UPGRADE_CONFIG[level][currentSkinLevel.current], hero);
    }

    if (animationName === PolpickSpineAnimations.FLY) {
      hero.animationState.clearTracks();

      hero.destroy();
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
    if (scene !== undefined && scene instanceof Astronaut) {
      const { hero } = scene;

      hero.animationState.addListener({
        end: animationEndEvent,
      });

      hero.animationState.addAnimation(0, PolpickSpineAnimations.IDLE, true);

      const skinName =
        SKIN_LEVEL_UPGRADE_CONFIG[level][currentSkinLevel.current];

      setSkin(skinName, hero);
    }
  };

  const skinUpgradeAnimation = (): Astronaut | null => {
    const game = phaser.current;

    if (game === null) {
      return null;
    }

    currentSkinLevel.current = skinLevel;

    const scene = game.scene.getScene("Astronaut");

    if (scene === undefined || !(scene instanceof Astronaut)) {
      return null;
    }

    const hero = scene.hero;
    const effectUpgrade = scene.effects;

    hero.animationState.setAnimation(0, PolpickSpineAnimations.UPGRADE, false);
    hero.animationState.addAnimation(0, PolpickSpineAnimations.IDLE, true);

    effectUpgrade.animationState.setEmptyAnimation(0);
    effectUpgrade.animationState.addAnimation(
      0,
      SpineAnimationEffects.UPGRADE_EFFECT,
      false,
      0.7
    );

    return scene;
  };

  const skinUpgradeAnimationAndFly = () => {
    const scene = skinUpgradeAnimation();

    if (scene === null) {
      return;
    }

    const hero = scene.hero;
    const effectSmoke = scene.effectsSmoke;

    hero.animationStateData.setMix(
      PolpickSpineAnimations.IDLE,
      PolpickSpineAnimations.FLY,
      0.2
    );
    hero.animationState.addAnimation(0, PolpickSpineAnimations.FLY, false, 3);
    hero.animationState.addEmptyAnimation(0);

    effectSmoke.animationState.setEmptyAnimation(0);
    effectSmoke.animationState.addAnimation(
      0,
      SpineAnimationEffects.SMOKE_FX,
      false,
      1.6
    );
  };

  useEffect(() => {
    if (phaserContainer.current === null) {
      return;
    }

    const astronaut = new Astronaut(level);

    const config: Phaser.Types.Core.GameConfig = {
      height: 350,
      width: 435,
      type: Phaser.AUTO,
      scene: [astronaut],
      transparent: true,
      antialias: true,
      parent: phaserContainer.current,
      callbacks: {
        postBoot: (game: Phaser.Game) => {
          const scene: Phaser.Scene = game.scene.getScene("Astronaut");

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

      const scene = phaser.current.scene.getScene("Astronaut");
      scene.events.off(Phaser.Scenes.Events.CREATE, createEvent);

      if (scene instanceof Astronaut && scene.hero) {
        scene.hero.animationState.removeListener({
          end: animationEndEvent,
        });
      }

      phaser.current.destroy(true);

      phaser.current = null;
    };
  }, []);

  useEffect(() => {
    if (addAnimation === null) {
      return;
    }

    if (addAnimation === "upgrade") {
      skinUpgradeAnimation();
    }

    if (addAnimation === "upgradeAnfFly") {
      skinUpgradeAnimationAndFly();
    }
  }, [addAnimation]);

  return (
    <div
      ref={phaserContainer}
      className={mergeClassNames(style.astronautWidget, className)}
      {...props}
    />
  );
};
