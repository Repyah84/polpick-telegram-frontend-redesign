import { useEffect, useState } from "react";
import { getUserInfo } from "../api/users/info";
import { ChestConfig } from "../types/chest/chest-config";
import { ChestType } from "../types/chest/chest-type";

interface AmountAndPrice {
  readonly amount: number;
  readonly price: number;
}

export const useChestInfo = (chestType: ChestType) => {
  const [error, setError] = useState<null | string>(null);

  const [imageUrl, setImageUrl] = useState("");
  const [chestAmountAndPrice, setChestAmountAndPrice] =
    useState<AmountAndPrice>({
      amount: 0,
      price: 0,
    });
  const [chestsConfig, setChestsConfig] = useState<ChestConfig[]>([]);

  useEffect(() => {
    void getUserInfo().then((info) => {
      if (info === null) {
        setError("Chest page data is not valid [ChestPage][info]");

        return;
      }

      const amountAndPrice = info.chestsAndPrices.find(
        (chestAndPrice) => chestAndPrice.chestType === chestType
      );

      const chest = info.chestsConfig.find((chest) => chest.type === chestType);

      if (chest !== undefined) {
        setImageUrl(chest.imageUrl);
      }

      if (amountAndPrice !== undefined) {
        setChestAmountAndPrice({
          amount: amountAndPrice.amount,
          price: amountAndPrice.price,
        });
      }

      setChestsConfig(info.chestsConfig || []);
    });
  }, []);

  return { error, imageUrl, chestAmountAndPrice, chestsConfig };
};
