import * as Phaser from "phaser";
import { SpineGameObject } from "@esotericsoftware/spine-phaser";
import { SPINE_ANIMATION_SOURCE_CONFIG } from "../configs/spine-animations-source";

const X = 215;
const Y = 335;

export class Astronaut extends Phaser.Scene {
  public hero!: SpineGameObject;
  public effects!: SpineGameObject;
  public effectsSmoke!: SpineGameObject;
  public starEffectOne!: SpineGameObject;
  public starEffectTwo!: SpineGameObject;

  public userLevel!: number;

  public constructor(public readonly currentUserLevel: number) {
    super("Astronaut");

    this.userLevel = currentUserLevel;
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
    this.hero.setScale(0.15);

    console.log("animationStateData", this.hero.animationStateData);
    console.log("this._effects", this.hero);

    this.effects = this.add.spine(X, Y, "effects-data", "effects-atlas");
    this.effects.setScale(0.17);

    this.effectsSmoke = this.add.spine(X, Y, "effects-data", "effects-atlas");
    this.effectsSmoke.setScale(0.3);
    this.effectsSmoke.animationState.timeScale = 0.4;

    this.starEffectOne = this.add.spine(
      100,
      300,
      "effects-data",
      "effects-atlas"
    );
    this.starEffectOne.animationState.setEmptyAnimation(0);
    this.starEffectOne.setScale(0.3);
    this.starEffectOne.animationState.timeScale = 0.4;

    this.starEffectTwo = this.add.spine(
      250,
      300,
      "effects-data",
      "effects-atlas"
    );
    this.starEffectTwo.animationState.setEmptyAnimation(0);
    this.starEffectTwo.setScale(0.3);
    this.starEffectTwo.animationState.timeScale = 0.4;
  }
}
