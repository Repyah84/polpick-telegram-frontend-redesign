import styles from "./Link.module.scss";
import chain from "../../../../../assets/img/svg/chain.svg";

interface LinkProps {
  text: string;
  url?: string;
}

export const Link = ({ text }: LinkProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.link}>
        <span>{text}</span>
        <img src={chain} alt="" />
      </div>
    </div>
  );
};
