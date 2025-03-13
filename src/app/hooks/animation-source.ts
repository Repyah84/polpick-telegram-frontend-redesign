import { useContext } from "react";
import { SpineAnimationSourceContext } from "../contexts/animation-source";

export const useSpineAnimationSource = () => {
  const contexts = useContext(SpineAnimationSourceContext);

  if (contexts === null) {
    throw new Error("SpineAnimationSourceContext is not prover");
  }

  const { resource } = contexts;

  return { resource };
};
