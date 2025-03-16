// import { SpinePlayer } from "@esotericsoftware/spine-player";
// import { PolpickSpineSkins } from "../types/spine-animations/skins";
// import { PolpickSpineAnimations } from "../types/spine-animations/animations";
// import { SpineAnimationEffects } from "../types/spine-animations/animation-effects";

// export type SpineAnimationEffectsDataType =
//   | "upgrade"
//   | "starFris"
//   | "starSecond"
//   | "lending"
//   | "levelUp";

// export interface SpineAnimationEffectsDataConfig {
//   readonly config: SpineEffectsConfig;
//   readonly size?: number;
// }

// export type SpineAnimationEffectsData = Partial<
//   Record<SpineAnimationEffectsDataType, SpineAnimationEffectsDataConfig>
// >;

// const viewportUpgradeStarsEffectSuccess = (player: SpinePlayer) => {
//   const trackEntry = player.animationState?.setAnimation(
//     0,
//     SpineAnimationEffects.UPGRADE_EFFECT,
//     true
//   );

//   if (trackEntry === undefined) {
//     return;
//   }

//   trackEntry.timeScale = 0.7;
// };

// const viewportUpgradeEffect: SpineAnimationEffectsDataConfig = {
//   config: {
//     viewport: { padBottom: "-50%", padLeft: "15%" },
//     success: (player: SpinePlayer) => {
//       player.animationState?.setAnimation(
//         0,
//         SpineAnimationEffects.UPGRADE_EFFECT,
//         false
//       );
//     },
//   },
// };

// const helmetUpgrade: SpineAnimationEffectsData = {
//   upgrade: viewportUpgradeEffect,
//   starFris: {
//     config: {
//       viewport: { padBottom: "5%" },
//       success: viewportUpgradeStarsEffectSuccess,
//     },
//     size: 1.8,
//   },
// };

// const trousesUgrade: SpineAnimationEffectsData = {
//   upgrade: viewportUpgradeEffect,
//   starFris: {
//     config: {
//       viewport: { padBottom: "-20%", padRight: "10%" },
//       success: viewportUpgradeStarsEffectSuccess,
//     },
//     size: 1.4,
//   },
// };

// const bodyUpgrade: SpineAnimationEffectsData = {
//   upgrade: viewportUpgradeEffect,
//   starFris: {
//     config: {
//       viewport: { padBottom: "5%" },
//       success: viewportUpgradeStarsEffectSuccess,
//     },
//     size: 1.3,
//   },
// };

// const gloversUpgrade: SpineAnimationEffectsData = {
//   upgrade: viewportUpgradeEffect,
//   starFris: {
//     config: {
//       viewport: { padBottom: "35%", padLeft: "-25%" },
//       success: viewportUpgradeStarsEffectSuccess,
//     },
//   },
//   starSecond: {
//     config: {
//       viewport: { padBottom: "50%", padRight: "-80%" },
//       success: viewportUpgradeStarsEffectSuccess,
//     },
//     size: 1.1,
//   },
// };

// const anteneUpgrade: SpineAnimationEffectsData = {
//   upgrade: viewportUpgradeEffect,
//   starFris: {
//     config: {
//       viewport: { padBottom: "20%", padLeft: "-40%" },
//       success: viewportUpgradeStarsEffectSuccess,
//     },
//     size: 1.7,
//   },
// };

// const backpackUpgrade: SpineAnimationEffectsData = {
//   upgrade: viewportUpgradeEffect,
//   starFris: {
//     config: {
//       viewport: { padBottom: "20%", padLeft: "-30%" },
//       success: viewportUpgradeStarsEffectSuccess,
//     },
//     size: 1.3,
//   },
// };

// const bodyCloversUpdate: SpineAnimationEffectsData = {
//   upgrade: viewportUpgradeEffect,
//   starFris: {
//     config: {
//       viewport: { padBottom: "70%", padLeft: "130%" },
//       success: viewportUpgradeStarsEffectSuccess,
//     },
//   },
//   starSecond: {
//     config: {
//       viewport: { padBottom: "35%", padRight: "35%" },
//       success: viewportUpgradeStarsEffectSuccess,
//     },
//   },
// };

// const tailUpgrade: SpineAnimationEffectsData = {
//   upgrade: viewportUpgradeEffect,
//   starFris: {
//     config: {
//       viewport: { padBottom: "-20%", padLeft: "-40%" },
//       success: viewportUpgradeStarsEffectSuccess,
//     },
//     size: 1.4,
//   },
// };

// const lending: SpineAnimationEffectsData = {
//   lending: {
//     config: {
//       viewport: { padBottom: "-160%" },
//       success: (player: SpinePlayer) => {
//         const trackEntry = player.animationState?.setAnimation(
//           0,
//           SpineAnimationEffects.SMOKE_FX,
//           false
//         );

//         if (trackEntry === undefined) {
//           return;
//         }

//         trackEntry.timeScale = 0.4;
//       },
//     },
//   },
// };

// const levelUp: SpineAnimationEffectsData = {
//   levelUp: {
//     config: {
//       viewport: { padBottom: "-2%", padLeft: "25%" },
//       success: (player: SpinePlayer) => {
//         const trackEntry = player.animationState?.setAnimation(
//           0,
//           SpineAnimationEffects.LEVEL_UP_EFFECT,
//           false
//         );

//         if (trackEntry === undefined) {
//           return;
//         }

//         trackEntry.timeScale = 0.4;
//       },
//     },
//   },
// };

// const earsUpdate: SpineAnimationEffectsData = {
//   upgrade: viewportUpgradeEffect,
//   starFris: {
//     config: {
//       viewport: { padBottom: "55%", padLeft: "-50%" },
//       success: viewportUpgradeStarsEffectSuccess,
//     },
//     size: 1.4,
//   },
//   starSecond: {
//     config: {
//       viewport: { padBottom: "80%", padRight: "-40%" },
//       success: viewportUpgradeStarsEffectSuccess,
//     },
//     size: 1.4,
//   },
// };

// export const ANIMATION_UPDATE_SKINS_EFFECTS_CONFIG: Partial<
//   Record<PolpickSpineSkins, SpineAnimationEffectsData>
// > = {
//   "2.Helmet_Upgrade": helmetUpgrade,
//   "3.Trouses_Upgrade": trousesUgrade,
//   "4.Body_Upgrade": bodyUpgrade,
//   "5.Gloves_Upgrade": gloversUpgrade,
//   "6.Antene_Upgrade": anteneUpgrade,
//   "7.Helmet_Upgrade_Backpack": backpackUpgrade,
//   "1. Trousers upgrade": trousesUgrade,
//   "2. Body upgrade + gloves": bodyCloversUpdate,
//   "3. Helmet upgrade": helmetUpgrade,
//   "4. Helmet upgrade": helmetUpgrade,
//   "5. Tail": tailUpgrade,
//   "6. Backpack": backpackUpgrade,
//   "2. Helmet upgrade": helmetUpgrade,
//   "3. Body upgrade": bodyUpgrade,
//   "4. Gloves upgrade + small antenna": gloversUpgrade,
//   "5. Trousers upgrade + bigger antenna": trousesUgrade,
//   "6. Helmet details upgrade + backpack": backpackUpgrade,
//   "7. Antenna upgrade": earsUpdate,
//   "2. Trousers upgrade": trousesUgrade,
//   "3. Body and gloves upgrade": bodyUpgrade,
//   "6. Spikes": backpackUpgrade,
//   "7. Helmet upgrade": helmetUpgrade,
//   "5. Glass upgrade": helmetUpgrade,
//   "6. Ears upgrade": earsUpdate,
//   "7. Backpack upgrade": backpackUpgrade,
//   "2. Trousers uograde": trousesUgrade,
//   "4, Helmet upgrade": helmetUpgrade,
//   "6. Cloak": earsUpdate,
//   "5.Helmet upgrade": helmetUpgrade,
//   "6.Helmet upgrade": helmetUpgrade,
//   "7. Tail": tailUpgrade,
//   "5. Helmet upgrade": helmetUpgrade,
//   "6. Helmet upgrade": helmetUpgrade,
//   "7.Helmet upgrade": helmetUpgrade,
// };

// export const ANIMATION_EFFECT_CONFIG: Partial<
//   Record<PolpickSpineAnimations, SpineAnimationEffectsData>
// > = {
//   landing: lending,
//   "level up": levelUp,
// };
