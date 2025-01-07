import { SoundDataKey } from "../../contexts/sound";
import { PolPickSlotValue } from "../../types/slot-machine/slot-value";

export const SOUND_RESULT: Map<PolPickSlotValue, SoundDataKey> = new Map([
  ["coin_bag", "slotWinCoin"],
  ["coin_treasure", "slotWinCoins"],
  ["common_chest", "slotWinChest"],
  ["legendary_chest", "slotWinChestLeg"],
  ["energy_refill", "slotWinEnergy"],
  ["multiplier_2x", "slotWinMultiplayer2"],
  ["multiplier_3x", "slotWinMultiplayer3"],
  ["multiplier_5x", "slotWinMultiplayer5"],
  ["energy_fixed", "slotWinEnergy"],
]);
