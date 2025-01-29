import { useEffect } from "react";
import { useStorPurchase } from "../../hooks/store-purchase";
import { PolpickLinkToggle } from "../../types/link-toggle";
import { PolPickPages } from "../../types/pages.enum";
import { ToggleNavBar } from "../../widgets/toggle-bar/ToggleBar";
import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { Hero } from "./ui/Hero";

import style from "./Store.module.scss";
import { storeGetItems } from "../../api/store/store-get-items";

const NAV_ITEMS: PolpickLinkToggle[] = [
  {
    link: PolPickPages.STORE,
    title: "all",
  },
  {
    link: `${PolPickPages.STORE}/${PolPickPages.STORE_ITEMS}/packages`,
    title: "packages",
  },
];

export const StorePage = () => {
  const { setStoreData } = useStorPurchase();
  useEffect(() => {
    (async () => {
      const items = await storeGetItems("all");

      if (items === null) {
        setStoreData([]);
        return;
      }

      setStoreData(items);
    })();
  }, []);

  return (
    <div className={style.storePage}>
      <div className={style.container}>
        <Hero />

        <ToggleNavBar navItems={NAV_ITEMS} className={style.toggle} />
      </div>

      <VewTransition matchesLevel={3} />
    </div>
  );
};
