import { DetailedHTMLProps, HTMLAttributes } from "react";
import { BoxComponent } from "../../components/box/Box";
import { mergeClassNames } from "../../libs/spinner/utils";
import { multiplier5x } from "../../layout/app-layout/AppImages";

import style from "./NavItemBoosters.module.scss";
import { OrionComponent } from "../../components/orion/Orion";
import { useNavigate } from "react-router-dom";
import { PolPickPages } from "../../types/pages.enum";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const NavItemBoosters = ({ className, ...props }: Props) => {
  const navigation = useNavigate();

  return (
    <div
      {...props}
      className={mergeClassNames(style.navItemBoosters, className)}
    >
      <BoxComponent
        boxColor="red"
        boxContent={
          <div
            className={style.boostersItem}
            onClick={() => navigation(PolPickPages.BOOSTERS)}
          >
            <OrionComponent
              className={style.orion}
              orionColor="white"
              orionType="sm"
            />

            <img className={style.image} src={multiplier5x} alt="Robot" />

            <span className={style.title}>BOOSTERS</span>
          </div>
        }
      />
    </div>
  );
};
