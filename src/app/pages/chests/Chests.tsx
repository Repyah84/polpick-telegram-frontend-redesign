import { Chest } from "./ui/chest/Chest";

import styles from "./Chests.module.scss";
import { useEffect, useState } from "react";
import { ChestsResolve } from "./Chests.resolve";
import { ChestType } from "../../types/chest/chest-type";
import { ChestAndPrice } from "../../types/chest/chest-and-price";

const getChestParameters = (
  chestsAndPriceArr: ChestAndPrice[],
  chestType: ChestType
) => {
  const chestsAndPrice = chestsAndPriceArr.find(
    (chest) => chest.chestType === chestType
  );

  return {
    price: chestsAndPrice?.price || 0,
    amount: chestsAndPrice?.amount || 0,
  };
};

export const ChestsPage = () => {
  const [chestsAndPrices, setChestsAndPrices] = useState<ChestAndPrice[]>([]);
  const [error, setError] = useState<null | string>(null);

  useEffect(() => {
    ChestsResolve()
      .then((data) => {
        const [info] = data;

        if (info === null) {
          setError("Chests page data is not valid [ChestsPage][info]");

          return;
        }

        setChestsAndPrices(info.chestsAndPrices || []);
      })
      .catch((error) => {
        setError(error);
      });
  }, []);

  return (
    <>
      {error !== null ? (
        <h3>{error}</h3>
      ) : (
        <div className={styles.chestsContainer}>
          <h2 className={styles.title}>Chests</h2>

          <div className={styles.chestListWrapper}>
            <div className={styles.chestList}>
              <Chest
                type="CommonChest"
                {...getChestParameters(chestsAndPrices, "CommonChest")}
              />

              <Chest
                type="LegendaryChest"
                {...getChestParameters(chestsAndPrices, "LegendaryChest")}
              />

              <Chest
                type="GalaxyChest"
                {...getChestParameters(chestsAndPrices, "GalaxyChest")}
              />

              <Chest
                type="EternalChest"
                {...getChestParameters(chestsAndPrices, "EternalChest")}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
