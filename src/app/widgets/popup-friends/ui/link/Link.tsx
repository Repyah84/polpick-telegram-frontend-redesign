import styles from "./Link.module.scss";
import chain from "../../../../../assets/img/svg/chain.svg";
import { useClipboard } from "../../../../hooks/clipboard";

interface LinkProps {
  text: string;
  url?: string;
}

export const Link = ({ text, url }: LinkProps) => {
  const { onClipboard } = useClipboard();

  return (
    <div className={styles.container}>
      <div className={styles.link}>
        <span>{text}</span>
        <img src={chain} alt="chain" onClick={() => onClipboard(url ?? "")} />
      </div>
    </div>
  );
};
