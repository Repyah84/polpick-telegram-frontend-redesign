import styles from "./Counter.module.scss";

interface CounterProps {
  total: number;
  avaible: number;
}
export const Counter = ({ avaible, total }: CounterProps) => {
  return (
    <div className={styles.counter}>
      <span className={styles.available}>{avaible}</span>/{total}
    </div>
  );
};
