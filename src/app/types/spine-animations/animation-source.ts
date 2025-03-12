import { SpinAnimationResource } from "./animation-effects-resource";

export interface SpineAnimationSourceData {
  readonly level: number;
  readonly source: SpinAnimationResource;
  readonly skeletonName: string;
  readonly atlasName: string;
  readonly imageName: string;
}
