import { useParams } from "react-router-dom";
import { PolpickPageParams } from "../../types/pages-params.enum";
import { useMemo, useState } from "react";
import { PolpickPurchaseCategory } from "../../types/store/purchase-category";
import { useStorPurchase } from "../../hooks/store-purchase";
import { StoreCard } from "./ui/card/Card";

import style from "./StoreItems.module.scss";

export const StoreItemsPage = () => {
  const routerParams = useParams() as {
    [key in PolpickPageParams.STORE_CATEGORY]: PolpickPurchaseCategory;
  };

  const [category] = useState<PolpickPurchaseCategory>(
    routerParams[PolpickPageParams.STORE_CATEGORY] || "all"
  );

  const { storeData, buyPurchase } = useStorPurchase();

  const items = useMemo(() => {
    if (storeData === null) {
      return [];
    }

    if (category === "all") {
      return storeData;
    }

    return storeData.filter((item) => item.category === category);
  }, [storeData]);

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
