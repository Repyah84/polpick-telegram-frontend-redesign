import { ReactNode } from "react";
import style from "./Placeholder.module.scss";

interface Props {
  readonly children: ReactNode;
  readonly badge?: ReactNode;
  readonly type?: "default" | "mute" | "badge" | "mute&badge" | "hide";
}

export const PlaceholderComponent = ({
  children,
  type = "default",
  badge = <span>Empty</span>,
}: Props) => {
  return (
    <div has-type={type} className={style.placeholder}>
      {(type === "mute" || type === "mute&badge") && (
        <div className={style.mute} />
      )}

      {(type === "badge" || type === "mute&badge") && (
        <div className={style.badge}>{badge}</div>
      )}

      <div className={style.content}>{children}</div>
    </div>
  );
};
