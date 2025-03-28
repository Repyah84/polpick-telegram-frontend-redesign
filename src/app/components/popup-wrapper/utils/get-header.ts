import { HeaderColor } from "../types/header-color";

import blue from "../../../../assets/img/svg/popup/blue-header.svg";
import darkBlue from "../../../../assets/img/svg/popup/blue-dark-header.ts.svg";
import violet from "../../../../assets/img/svg/popup/violet-header.svg";
import gold from "../../../../assets/img/svg/popup/gold-header.svg";
import grey from "../../../../assets/img/svg/popup/grey-header.svg";
import cherry from "../../../../assets/img/svg/popup/cherry-header.svg";
import starlight from "../../../../assets/img/svg/popup/starlight-header.svg";
import red from "../../../../assets/img/svg/popup/red-header.svg";

const HEADER_META = new Map<HeaderColor, string>([
  ["blue", blue],
  ["darkBlue", darkBlue],
  ["violet", violet],
  ["gold", gold],
  ["grey", grey],
  ["cherry", cherry],
  ["starlight", starlight],
  ["darkBlueX", violet],
  ["red", red],
  ["lightBlue", blue],
  ["darkGreen", blue],
]);

export const getPopUpWrapperHeader = (value: HeaderColor) => {
  return HEADER_META.get(value);
};
