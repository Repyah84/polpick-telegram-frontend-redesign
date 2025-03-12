import { PolpickSpineSkins } from "../types/spine-animations/skins";

export const SKIN_LEVEL_UPGRADE_CONFIG: {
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
