import buttonPo from "../../../../../../../assets/img/webp/slots-ap-button.webp";
import button from "../../../../../../../assets/img/webp/slots-click-button.webp";
import buttonStop from "../../../../../../../assets/img/webp/slots-btn-stop.webp";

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
