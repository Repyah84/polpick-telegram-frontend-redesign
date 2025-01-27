import slot from "../../../../../assets/img/svg/slot-icon.svg";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { Counter } from "../counter/Counter";
import styles from "./Card.module.scss";

interface CardProps {
  title: string;
  descr: string;
  type: "buy" | "refresh" | "active";
}

export const Card = ({ title, descr, type }: CardProps) => {
  return (
    <div className={styles.card}>
      <div>
        <h2 className={styles.header}>{title}</h2>
        <p className={styles.description}>{descr}</p>
      </div>
      <div className={styles.count}>
        <img src={slot} alt="slot" className={styles.slot} />
        <Counter avaible={0} total={3} />
      </div>

      <ButtonCommon buttonColor="primary" className={styles.button}>
        <span className={styles.buttonContent}>Buy</span>
      </ButtonCommon>
    </div>
  );
};
