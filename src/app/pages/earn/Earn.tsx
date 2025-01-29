import { Hero } from "./ui/hero/Hero";
import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { ToggleNavBar } from "../../widgets/toggle-bar/ToggleBar";
import { PolpickLinkToggle } from "../../types/link-toggle";
import { PolPickPages } from "../../types/pages.enum";
import { useEffect } from "react";
import { EarnResolve } from "./Earn.resolve";
import { useQuests } from "../../hooks/quests";

import styles from "./Earn.module.scss";

export const EarnPage = () => {
  const navList: PolpickLinkToggle[] = [
    {
      link: `${PolPickPages.EARN}/${PolPickPages.EARN_DAILY}`,
      title: "daily task",
    },
    {
      link: PolPickPages.EARN,
      title: "lucky task",
    },
  ];

  const { setQuests } = useQuests();

  useEffect(() => {
    void EarnResolve().then(([quests]) => {
      setQuests(quests);
    });
  }, []);

  return (
    <div className={styles.earnPage}>
      <div className={styles.container}>
        <Hero />

        <ToggleNavBar navItems={navList} className={styles.toggle} />
      </div>

      <VewTransition matchesLevel={3} />
    </div>
  );
};
