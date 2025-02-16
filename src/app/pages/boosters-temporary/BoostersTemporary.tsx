import { useStore } from "../../hooks/store";

import { LuckySpin } from "./ui/LuckySpin/LuckySpin";

import { PolPickStoreItemType } from "../../types/store/item-type";

import styles from "./BoostersTemporary.module.scss";

export const BoostersTemporaryPage = () => {
  const { boosters } = useStore();

  return (
    <div className={styles.temporaryContainer}>
      {boosters
        .find((value) => value.name === "Temporary")
        ?.items.map((item) => {
          if (item.type === PolPickStoreItemType.LUCKY_SPIN) {
            return <LuckySpin key={item.id} {...item} />;
          }

          return;
        })}
    </div>
  );
};
