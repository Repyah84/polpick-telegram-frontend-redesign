import { DetailedHTMLProps, HTMLAttributes } from "react";
import { BoxComponent } from "../../components/box/Box";
import { mergeClassNames } from "../../libs/spinner/utils";

import style from "./NavItemBoosters.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const NavItemBoosters = ({ className, ...props }: Props) => {
  return (
    <div
      {...props}
      className={mergeClassNames(style.navItemBoosters, className)}
    >
      <BoxComponent
        boxColor="red"
        boxContent={
          <div className={style.boostersItem}>
            <span>Boosters</span>
          </div>
        }
      />
    </div>
  );
};
