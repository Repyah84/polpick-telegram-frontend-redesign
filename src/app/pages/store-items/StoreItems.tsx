import { useParams } from "react-router-dom";
import { PolpickPageParams } from "../../types/pages-params.enum";
import { useMemo, useState } from "react";
import { PolpickPurchaseCategory } from "../../types/store/purchase-category";
import { useStorPurchase } from "../../hooks/store-purchase";
import { StoreCard } from "./ui/card/Card";

import style from "./StoreItems.module.scss";

export const StoreItemsPage = () => {
  const routerParams =
    (useParams() as Record<
      PolpickPageParams.STORE_CATEGORY,
      PolpickPurchaseCategory
    >) || null;

  const [category] = useState<PolpickPurchaseCategory>(
    routerParams["store-category"] || "all"
  );

  const { storeData, buyPurchase } = useStorPurchase();

  const items = useMemo(
    () =>
      category === "all"
        ? storeData
        : storeData.filter((item) => item.category === category),
    [storeData]
  );

  return (
    <div className={style.storeItemsPage}>
      <div className={style.container}>
        <div className={style.storeItems}>
          {items.map((item) => (
            <div key={item.id} className={style.item}>
              <StoreCard purchase={item} buy={buyPurchase} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
