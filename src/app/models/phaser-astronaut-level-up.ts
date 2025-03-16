import * as Phaser from "phaser";
import { SpineGameObject } from "@esotericsoftware/spine-phaser";
import { SPINE_ANIMATION_SOURCE_CONFIG } from "../configs/spine-animations-source";

const X = 215;
const Y = 435;

export class AstronautLevelUp extends Phaser.Scene {
  public hero!: SpineGameObject;
  public heroNextLevel: SpineGameObject | null = null;
  public effects!: SpineGameObject;
  public effectsSmoke!: SpineGameObject;

  public userLevel!: number;
  public hasNextLevel!: boolean;

  public constructor(
    public readonly currentUserLevel: number,
    public readonly userHasNextLevel: boolean
  ) {
    super("AstronautLevelUp");

    this.userLevel = currentUserLevel;
    this.hasNextLevel = userHasNextLevel;
  }

  public preload() {
    /**
     * Hero
     */
    this.load.spineJson(
      "hero-data",
      SPINE_ANIMATION_SOURCE_CONFIG[this.userLevel].skeleton
    );
    this.load.spineAtlas(
      "hero-atlas",
      SPINE_ANIMATION_SOURCE_CONFIG[this.userLevel].atlas
    );
    /**
     * Hero next level
     * Initial loading animation data if user yas next level
     */
    if (!this.hasNextLevel) {
      const level = this.userLevel + 1;

      this.load.spineJson(
        "hero-next-level-data",
        SPINE_ANIMATION_SOURCE_CONFIG[level].skeleton
      );
      this.load.spineAtlas(
        "hero-next-level-atlas",
        SPINE_ANIMATION_SOURCE_CONFIG[level].atlas
      );
    }
    /**
     * Effects
     */
    this.load.spineJson("effects-data", "/spine/LuckyRocket_effects.json");
    this.load.spineAtlas(
      "effects-atlas",
      "/spine/LuckyRocket_effects.atlas.txt"
    );
  }

  public create() {
    console.log("create");

    this.hero = this.add.spine(X, Y, "hero-data", "hero-atlas");
    this.hero.setScale(0.19);

    console.log("animationStateData", this.hero.animationStateData);
    console.log("this._effects", this.hero);

    if (!this.hasNextLevel) {
      this.heroNextLevel = this.make.spine({
        x: X,
        y: Y,
        dataKey: "hero-next-level-data",
        atlasKey: "hero-next-level-atlas",
      });
      this.heroNextLevel.setScale(0.19);
    }

    this.effects = this.add.spine(X, Y, "effects-data", "effects-atlas");
    this.effects.setScale(0.2);
    this.effects.animationState.timeScale = 0.8;

    this.effectsSmoke = this.add.spine(X, Y, "effects-data", "effects-atlas");
    this.effectsSmoke.setScale(0.3);
    this.effectsSmoke.animationState.timeScale = 0.8;
  }
}
