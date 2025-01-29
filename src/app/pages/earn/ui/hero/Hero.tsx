import { OrionComponent } from "../../../../components/orion/Orion";

import tablet from "../../../../../assets/img/webp/tablet.webp";
import rings from "../../../../../assets/img/svg/rings.svg";

import styles from "./Hero.module.scss";

export const Hero = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.heroContainer}>
        <img
          width={235}
          height={100}
          src={rings}
          alt="frame"
          className={styles.frame}
        />

        <OrionComponent
          orionColor="orangeLight"
          orionType="sm"
          orionOpacity={0.8}
          className={styles.orion}
        />

        <img
          width={94}
          height={94}
          src={tablet}
          alt="phone"
          className={styles.tablet}
        />
      </div>

      <h2 className={styles.title}>Tasks</h2>
    </div>
  );
};
