import { useClipboard } from "../../../../hooks/clipboard";

import chain from "../../../../../assets/img/svg/chain.svg";

import styles from "./Link.module.scss";

interface LinkProps {
  text: string | null;
  url: string | null;
}

export const Link = ({ text, url }: LinkProps) => {
  const { onClipboard } = useClipboard();

  const onImageCopyClick = () => {
    if (url === null) {
      return;
    }

    onClipboard(url);
  };

  return (
    <div className={styles.container}>
      <div className={styles.link}>
        <span>{text}</span>

        <img src={chain} alt="chain" onClick={onImageCopyClick} />
      </div>
    </div>
  );
};
