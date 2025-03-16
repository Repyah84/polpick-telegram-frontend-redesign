import { useClipboard } from "../../../../hooks/clipboard";
import styles from "./Link.module.scss";

import chain from "../../../../../assets/img/svg/chain.svg";

import { ButtonIconComponent } from "../../../../components/button-icon/ButtonIcon";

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

        <ButtonIconComponent
          btnType="inline"
          btnSize="content"
          onClick={onImageCopyClick}
        >
          <img src={chain} alt="chain" />
        </ButtonIconComponent>
      </div>
    </div>
  );
};
