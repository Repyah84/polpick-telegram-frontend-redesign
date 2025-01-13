import buttonBg from "../../../../../assets/img/svg/buttonBg.svg";
import styles from "./Button.module.scss";
export const Button = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${buttonBg})`,
      }}
      className={styles.button}
    >
      Send
    </div>
  );
};
