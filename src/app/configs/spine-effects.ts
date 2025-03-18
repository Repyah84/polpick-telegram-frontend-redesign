import { PolpickSpineSkins } from "../types/spine-animations/skins";

export type SpineAnimationEffectsDataType = "starFris" | "starSecond";

export interface SpineEffectsConfig {
  readonly X: number;
  readonly Y: number;
  readonly scale: number;
}

export type SpineAnimationEffectsData = Partial<
  Record<SpineAnimationEffectsDataType, SpineEffectsConfig>
>;

const helmetUpgrade: SpineAnimationEffectsData = {
  starFris: {
    X: 220,
    Y: 365,
    scale: 0.35,
  },
};

const trousesUgrade: SpineAnimationEffectsData = {
  starFris: {
    X: 220,
    Y: 450,
    scale: 0.3,
  },
};

const bodyUpgrade: SpineAnimationEffectsData = {
  starFris: {
    X: 220,
    Y: 385,
    scale: 0.25,
  },
};

const gloversUpgrade: SpineAnimationEffectsData = {
  starFris: {
    X: 190,
    Y: 350,
    scale: 0.18,
  },
  starSecond: {
    X: 270,
    Y: 325,
    scale: 0.18,
  },
};

const anteneUpgrade: SpineAnimationEffectsData = {
  starFris: {
    X: 160,
    Y: 300,
    scale: 0.25,
  },
};

const backpackUpgrade: SpineAnimationEffectsData = {
  starFris: {
    X: 180,
    Y: 385,
    scale: 0.25,
  },
};

const tailUpgrade: SpineAnimationEffectsData = {
  starFris: {
    X: 170,
    Y: 430,
    scale: 0.25,
  },
};

const earsUpdate: SpineAnimationEffectsData = {
  starFris: {
    X: 170,
    Y: 280,
    scale: 0.22,
  },
  starSecond: {
    X: 240,
    Y: 245,
    scale: 0.2,
  },
};

export const ANIMATION_UPDATE_SKINS_EFFECTS_CONFIG: Partial<
  Record<PolpickSpineSkins, SpineAnimationEffectsData>
> = {
  "2.Helmet_Upgrade": helmetUpgrade,
  "3.Trouses_Upgrade": trousesUgrade,
  "4.Body_Upgrade": bodyUpgrade,
  "5.Gloves_Upgrade": gloversUpgrade,
  "6.Antene_Upgrade": anteneUpgrade,
  "7.Helmet_Upgrade_Backpack": backpackUpgrade,
  "1. Trousers upgrade": trousesUgrade,
  "2. Body upgrade + gloves": bodyUpgrade,
  "3. Helmet upgrade": earsUpdate,
  "4. Helmet upgrade": helmetUpgrade,
  "5. Tail": tailUpgrade,
  "6. Backpack": backpackUpgrade,
  "2. Helmet upgrade": helmetUpgrade,
  "3. Body upgrade": bodyUpgrade,
  "4. Gloves upgrade + small antenna": gloversUpgrade,
  "5. Trousers upgrade + bigger antenna": trousesUgrade,
  "6. Helmet details upgrade + backpack": backpackUpgrade,
  "7. Antenna upgrade": earsUpdate,
  "2. Trousers upgrade": trousesUgrade,
  "3. Body and gloves upgrade": bodyUpgrade,
  "6. Spikes": helmetUpgrade,
  "7. Helmet upgrade": helmetUpgrade,
  "5. Glass upgrade": helmetUpgrade,
  "6. Ears upgrade": earsUpdate,
  "7. Backpack upgrade": backpackUpgrade,
  "2. Trousers uograde": trousesUgrade,
  "4, Helmet upgrade": helmetUpgrade,
  "6. Cloak": backpackUpgrade,
  "5.Helmet upgrade": helmetUpgrade,
  "6.Helmet upgrade": helmetUpgrade,
  "7. Tail": tailUpgrade,
  "5. Helmet upgrade": helmetUpgrade,
  "6. Helmet upgrade": helmetUpgrade,
  "7.Helmet upgrade": helmetUpgrade,
};
