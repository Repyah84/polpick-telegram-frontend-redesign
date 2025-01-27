import styles from "./Counter.module.scss";

interface CounterProps extends React.HTMLAttributes<HTMLDivElement> {
  total: number;
  avaible: number;
}

export const Counter = ({ avaible, total, className }: CounterProps) => {
  return (
    <div className={`${styles.counter} ${className}`}>
      <span className={styles.available}>{avaible}</span>/{total}
    </div>
  );
};
