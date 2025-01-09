import {
  buttonStop,
  button,
  buttonPo,
} from "../../../../../../layout/app-layout/AppImages";

import style from "./SpinButton.module.scss";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  readonly isGameRun: boolean;
  readonly state?: "default" | "isHandle";
}

export const SlotButton = ({
  isGameRun,
  state = "default",
  ...props
}: Props) => {
  return (
    <div className={style.spinButton}>
      <button has-state={state} {...props} className={style.button}>
        <img className={style.image} src={isGameRun ? buttonStop : button} />
      </button>

      <img className={style.buttonAp} src={buttonPo} />
    </div>
  );
};
