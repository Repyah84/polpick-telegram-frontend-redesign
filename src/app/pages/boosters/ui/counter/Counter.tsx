import styles from "./Counter.module.scss";

interface CounterProps extends React.HTMLAttributes<HTMLDivElement> {
  total: number;
  avaible: number;
}

export const Counter = ({ avaible, total, className, id }: CounterProps) => {
  return (
    <div className={`${styles.counter} ${className}`} id={id}>
      <span>
        <span className={styles.available}>{avaible}</span>/{total}{" "}
      </span>
    </div>
  );
};
