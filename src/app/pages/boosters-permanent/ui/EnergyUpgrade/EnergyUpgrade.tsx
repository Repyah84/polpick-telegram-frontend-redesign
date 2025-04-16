import { FC } from "react";
import { Counter } from "../../../boosters/ui/counter/Counter";
import { EarnComponent } from "../../../../components/earn/Earn";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useStore } from "../../../../hooks/store";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { BOOSTERS_DESCRIPTIONS } from "../../../../const/boosters-descriptions";
import { PolPickStoreRocketUpdates } from "../../../../types/store/rocket-updates";

import EnergyImage from "../../../../../assets/img/webp/battery-up.webp";
import SmallEnergyImage from "../../../../../assets/img/webp/roulette/small-energy.webp";

import styles from "./EnergyUpgrade.module.scss";

export const EnergyUpgrade: FC<PolPickStoreRocketUpdates> = ({
  name,
  type,
  currentStep,
  maxUpdates,
  price,
  additionNumber,
}) => {
  const { buyItem } = useStore();
  const isActive = currentStep < maxUpdates;

  return (
    <div className={styles.cardWrapper}>
      <div
        className={mergeClassNames(
          styles.card,
          isActive ? "" : styles.inactive
        )}
      >
        <div className={styles.headerContainer}>
          <h2 className={styles.header}>{name}</h2>
          <p className={styles.description}>{BOOSTERS_DESCRIPTIONS[type]}</p>
        </div>

        <div className={styles.reward}>
          <div className={styles.imageContainer}>
            <img src={EnergyImage} className={styles.avatar} />
          </div>

          <div className={styles.rewardItem}>
            {isActive && (
              <div className={styles.rewardCount}>
                <img src={SmallEnergyImage} alt="energy" />+{additionNumber}
              </div>
            )}

            <Counter
              total={maxUpdates}
              used={currentStep}
              className={styles.count}
              id={!isActive ? styles.countGray : ""}
            />
          </div>
        </div>
      </div>

      <div className={styles.buttonContainer}>
        {isActive ? (
          <ButtonCommon
            buttonColor="primary"
            className={styles.button}
            onClick={() => buyItem(type)}
          >
            <div className={styles.buttonContent}>
              Upgrade
              <EarnComponent
                value={price[currentStep]}
                className={styles.whiteColor}
              />
            </div>
          </ButtonCommon>
        ) : (
          <ButtonCommon buttonColor="accept" className={styles.button}>
            <span className={styles.buttonLimit}>You raced limit</span>
          </ButtonCommon>
        )}
      </div>
    </div>
  );
};
