import { useEffect } from "react";
import { PolpickLinkToggle } from "../../types/link-toggle";
import { PolPickPages } from "../../types/pages.enum";
import { ToggleNavBar } from "../../widgets/toggle-bar/ToggleBar";
import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import styles from "./Boosters.module.scss";
import { useStore } from "../../hooks/store";

const NAV_ITEMS: PolpickLinkToggle[] = [
  {
    link: PolPickPages.BOOSTERS,
    title: "Temporary",
    icon: <img width={24} />,
  },
  {
    link: `${PolPickPages.BOOSTERS}/${PolPickPages.BOOSTERS_PERMANENT}`,
    title: "Permanent",
  },
];

export const Boosters = () => {
  const { getStoreItems } = useStore();

  useEffect(() => {
    getStoreItems();
  }, []);

  return (
    <div className={styles.boostersPage}>
      <div className={styles.content}>
        <h1 className={styles.header}>Boosters</h1>
        <ToggleNavBar navItems={NAV_ITEMS} />
      </div>

      <VewTransition matchesLevel={3} />
    </div>
  );
};
