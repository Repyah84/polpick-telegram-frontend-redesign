import { SlotAnimations } from "../../libs/spinner/core/slotCounter";

export const ANIMATION_LIST_LONG: (time: number) => SlotAnimations[] = (
  time
) => {
  const animationTime = time * 0.001;

  return [
    {
      time: 1.5,
      delay: 0.6,
      type: "cubic-bezier( 0.68, -0.12, 0.265, 1.12 )",
    },
    {
      time: 1.5,
      delay: 0.4,
      type: "cubic-bezier( 0.68, -0.12, 0.265, 1.12 )",
    },
    {
      time: animationTime,
      delay: 0,
      type: "cubic-bezier( 0.68, -0.065, 0.265, 1 )",
    },
  ];
};

export const ANIMATION_LIST_SHORT: (time: number) => SlotAnimations[] = (
  time
) => {
  const animationTime = time * 0.001;

  return [
    {
      time: animationTime,
      delay: 0.6,
      type: "cubic-bezier( 0.68, -0.12, 0.265, 1.12 )",
    },
    {
      time: animationTime,
      delay: 0.4,
      type: "cubic-bezier( 0.68, -0.12, 0.265, 1.12 )",
    },
    {
      time: animationTime,
      delay: 0,
      type: "cubic-bezier( 0.68, -0.12, 0.265, 1.12 )",
    },
  ];
};
