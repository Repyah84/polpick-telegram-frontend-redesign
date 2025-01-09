import styles from "./Button.module.scss";
import copy from "../../../../../assets/img/svg/copy.svg";
interface ButtonProps {
  text: string;
  onClick: () => void;
}

export const Button = ({ onClick, text }: ButtonProps) => {
  return (
    <button className={styles.button} onClick={onClick}>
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
