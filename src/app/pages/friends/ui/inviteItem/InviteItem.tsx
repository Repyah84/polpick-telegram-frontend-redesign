import help from "../../../../../assets/img/svg/remark.svg";

import styles from "./InviteItem.module.scss";

interface InviteItemProps {
  image: string;
  title: string;
  subTitle: string;
}

export const InviteItem = ({ image, title, subTitle }: InviteItemProps) => {
  return (
    <div className={`${styles.item} item`}>
      <img src={image} alt="image" className={styles.image} />

      <div className={styles.text}>
        <span className={styles.title}>{title}</span>

        <span className={styles.subTitle}>{subTitle}</span>
      </div>

      <img src={help} alt="help" className={styles.help} />
    </div>
  );
};
