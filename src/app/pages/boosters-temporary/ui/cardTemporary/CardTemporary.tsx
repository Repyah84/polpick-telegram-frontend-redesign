import slot from "../../../../../assets/img/svg/slot-icon.svg";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { TimerComponent } from "../../../../components/timer/Timer";
import { Counter } from "../../../boosters/ui/counter/Counter";
import styles from "./Card.module.scss";

interface CardProps {
  title: string;
  descr: string;
  type: "buy" | "refresh" | "active";
}

export const CardTemporary = ({ title, descr, type }: CardProps) => {
  const cardClass = `${styles.card} ${styles[type]}`;

  const getButton = () => {
    if (type === "buy") {
      return (
        <ButtonCommon buttonColor="primary" className={styles.button}>
          <span className={styles.buttonContent}>Buy</span>
        </ButtonCommon>
      );
    } else if (type === "refresh") {
      return (
        <ButtonCommon buttonColor="accept" className={styles.button}>
          <span className={styles.buttonRefreshContent}>
            Refresh in{"  "}
            <TimerComponent run={true} time={300000}></TimerComponent>
          </span>
        </ButtonCommon>
      );
    } else if (type === "active") {
      return (
        <ButtonCommon buttonColor="accept" className={styles.button}>
          <span className={styles.buttonRefreshContent}>
            Active in <TimerComponent run={true} time={300000}></TimerComponent>
          </span>
        </ButtonCommon>
      );
    }
  };

  return (
    <div className={cardClass}>
      <div className={styles.headerContainer}>
        <h2 className={styles.header}>{title}</h2>
        <p className={styles.description}>{descr}</p>
      </div>
      <div className={styles.count}>
        <img src={slot} alt="slot" className={styles.slot} />
        <Counter avaible={0} total={3} className={styles.counter} />
      </div>
      {getButton()}
    </div>
  );
};
