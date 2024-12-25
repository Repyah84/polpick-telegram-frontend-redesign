import { SpinItemComponent } from "./components/spin-item/SpinItem";
import style from "./SpinAnimation.module.scss";

export const SpinAnimation = () => {
  return (
    <div className={style.spinAnimation}>
      <SpinItemComponent value={[1684654654]} delay={0} />
      <SpinItemComponent value={[5465416848]} delay={10} />
      <span>,</span>
      <SpinItemComponent value={[6546546356]} delay={50} />
      <SpinItemComponent value={[5946541357]} delay={30} />
      <SpinItemComponent value={[6413743548]} delay={40} />
      <span>.</span>
      <SpinItemComponent value={[6846687687]} delay={20} />
      <SpinItemComponent value={[6843516874]} delay={60} />
    </div>
  );
};
