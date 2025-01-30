import { OrionComponent } from "../../../components/orion/Orion";

import store from "../../../../assets/img/webp/store.webp";
import rings from "../../../../assets/img/svg/rings.svg";

import styles from "./Hero.module.scss";

export const Hero = () => {
  return (
    <div className={styles.hero}>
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

        <img height={120} src={store} alt="phone" className={styles.tablet} />
      </div>

      <h2 className={styles.title}>Store</h2>
    </div>
  );
};
