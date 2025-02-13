import { PolPickSlotValue } from "../../types/slot-machine/slot-value";

type LottiePosition = {
  readonly top: string | number;
  readonly left: string | number;
  readonly right: string | number;
};

export const ANIMATION_POSITION: Map<PolPickSlotValue, LottiePosition> =
  new Map([
    [
      "coin_bag",
      {
        top: "-30%",
        left: 0,
        right: 0,
      },
    ],
    [
      "coin_treasure",
      {
        top: "-40%",
        left: 0,
        right: 0,
      },
    ],
    [
      "common_chest",
      {
        top: "-65%",
        left: 0,
        right: 0,
      },
    ],
    [
      "energy_refill",
      {
        top: "3%",
        left: "30%",
        right: "30%",
      },
    ],
    [
      "energy_fixed",
      {
        top: "3%",
        left: "30%",
        right: "30%",
      },
    ],
    [
      "legendary_chest",
      {
        top: "-65%",
        left: 0,
        right: 0,
      },
    ],
    [
      "multiplier_2x",
      {
        top: "-260px",
        left: 0,
        right: 0,
      },
    ],
    [
      "multiplier_3x",
      {
        top: "-260px",
        left: 0,
        right: 0,
      },
    ],
    [
      "multiplier_5x",
      {
        top: "-260px",
        left: 0,
        right: 0,
      },
    ],
  ]);
