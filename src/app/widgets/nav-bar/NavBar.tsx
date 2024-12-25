import { flushSync } from "react-dom";
import { PolPickLink } from "../../types/link";
import { PolPickPages } from "../../types/pages.enum";
import { useLocation, useNavigate } from "react-router-dom";

import style from "./NavBar.module.scss";

export const NavbarWidget = () => {
  const navigations: PolPickLink[] = [
    {
      link: PolPickPages.EARN,
      title: "Predict",
    },
    {
      link: `/${PolPickPages.WIN}` as PolPickPages,
      title: "Spin",
    },
    {
      link: `/${PolPickPages.CHEST}` as PolPickPages,
      title: "Chest",
    },
  ];

  const navigate = useNavigate();
  const location = useLocation();

  const navigationWithTransition =
    (link: string) => (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
      e.preventDefault();

      if (location.pathname === link) {
        return;
      }

      document.startViewTransition(() => {
        flushSync(() => {
          navigate(link);
        });
      });
    };

  return (
    <div className={style.navBarWidget}>
      {navigations.map((navItem) => (
        <a
          href={navItem.link}
          key={navItem.link}
          is-active={(location.pathname === navItem.link).toString()}
          className={style.link}
          onClick={navigationWithTransition(navItem.link)}
        >
          <span>{navItem.title}</span>
        </a>
      ))}
    </div>
  );
};
