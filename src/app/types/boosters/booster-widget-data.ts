import { PopupType } from "../../contexts/popup";

export interface BoosterWidgetData {
  readonly name: string;
  readonly type: PopupType;
  readonly time: number;
  readonly isVisible: boolean;
  readonly timeOverHandler?: () => void;
}
