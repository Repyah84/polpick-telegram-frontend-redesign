import { EarnComponent } from "../../../../components/earn/Earn";

import styles from "./QuestContent.module.scss";

type Props = {
  readonly title: string;
  readonly rewardCoins: number;
  readonly description: string;
};

export const QuestContent = ({ title, rewardCoins, description }: Props) => {
  return (
    <div className={styles.questContent}>
      <div className={styles.reward}>
        <h4 className={styles.title}>{title}</h4>

        <EarnComponent value={rewardCoins} className={styles.earn} />
      </div>

      <div className={styles.description}>{description}</div>
    </div>
  );
};
