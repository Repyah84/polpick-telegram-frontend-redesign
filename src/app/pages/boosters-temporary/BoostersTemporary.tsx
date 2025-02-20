import { ReactNode } from "react";

import { LuckySpin } from "./ui/LuckySpin/LuckySpin";

import { useStore } from "../../hooks/store";

import { PolPickStoreItem } from "../../types/store/item";
import { PolPickStoreItemType } from "../../types/store/item-type";
import { PolPickStoreLuckySpin } from "../../types/store/lucky-spin";

import styles from "./BoostersTemporary.module.scss";

const getBooster = (item: PolPickStoreItem) => {
  const items = new Map<PolPickStoreItemType, ReactNode>([
    [
      PolPickStoreItemType.LUCKY_SPIN,
      <LuckySpin key={item.id} {...(item as PolPickStoreLuckySpin)} />,
    ],
  ]);

  return items.get(item.type);
};

export const BoostersTemporaryPage = () => {
  const { boosters } = useStore();

  return (
    <div className={styles.temporaryContainer}>
      {boosters
        .find((value) => value.name === "Temporary")
        ?.items.map((item) => getBooster(item))}
    </div>
  );
};
