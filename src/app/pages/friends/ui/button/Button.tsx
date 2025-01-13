import styles from "./Button.module.scss";
import copy from "../../../../../assets/img/svg/copy.svg";
interface ButtonProps {
  text: string;
  handleClick: () => void;
}

export const Button = ({ handleClick, text }: ButtonProps) => {
  return (
    <button className={styles.button} onClick={() => handleClick()}>
      {text}
    </button>
  );
};

export const CopyButton = () => {
  return (
    <button className={styles.copyButton}>
      <img src={copy} alt="copy" />
    </button>
  );
};
