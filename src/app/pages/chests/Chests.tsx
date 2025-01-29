import { Chest } from "./ui/chest/Chest";
import { useEffect, useState } from "react";
import { ChestsResolve } from "./Chests.resolve";
import { ChestType } from "../../types/chest/chest-type";
import { ChestAndPrice } from "../../types/chest/chest-and-price";

import styles from "./Chests.module.scss";

interface ChestImage {
  type: ChestType;
  url: string;
}

const getChestParameters = (
  chestsImages: ChestImage[],
  chestsAndPriceArr: ChestAndPrice[],
  chestType: ChestType
) => {
  const chestsAndPrice = chestsAndPriceArr.find(
    (chest) => chest.chestType === chestType
  );
  const chestImage = chestsImages.find((image) => image.type === chestType);

  return {
    price: chestsAndPrice?.price || 0,
    amount: chestsAndPrice?.amount || 0,
    imageUrl: chestImage?.url || "",
  };
};

const CHESTS_TYPE_SEQUENCE: ChestType[] = [
  "CommonChest",
  "LegendaryChest",
  "GalaxyChest",
  "EternalChest",
];

export const ChestsPage = () => {
  const [chestsAndPrices, setChestsAndPrices] = useState<ChestAndPrice[]>([]);
  const [error, setError] = useState<null | string>(null);
  const [chestsImages, setChestsImages] = useState<ChestImage[]>([]);

  useEffect(() => {
    ChestsResolve()
      .then((data) => {
        const [info] = data;

        if (info === null) {
          setError("Chests page data is not valid [ChestsPage][info]");

          return;
        }

        setChestsAndPrices(info.chestsAndPrices || []);

        setChestsImages(
          info.chestsConfig.map((chest) => ({
            type: chest.type,
            url: chest.imageUrl,
          }))
        );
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
              {CHESTS_TYPE_SEQUENCE.map((chestType) => (
                <Chest
                  key={chestType}
                  type={chestType}
                  {...getChestParameters(
                    chestsImages,
                    chestsAndPrices,
                    chestType
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
