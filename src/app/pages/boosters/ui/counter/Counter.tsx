import styles from "./Counter.module.scss";

interface CounterProps extends React.HTMLAttributes<HTMLDivElement> {
  total: number;
  used: number;
}

export const Counter = ({ used, total, className, id }: CounterProps) => {
  return (
    <div className={`${styles.counter} ${className}`} id={id}>
      <span>
        <span className={styles.used}>{used}</span>/{total}{" "}
      </span>
    </div>
  );
};
