import { BoxComponent } from "../../../../components/box/Box";
import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { useNavigate } from "react-router-dom";
import { PolPickPages } from "../../../../types/pages.enum";
import { useGames } from "../../../../hooks/games";
import { Badge } from "../badge/Badge";

import meteorImage from "../../../../../assets/img/svg/meteor.svg";

import style from "./Meteor.module.scss";

interface Props
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  readonly currencyAmount: number;
  readonly currencyPerHour: number;
}

export const MeteorWidget = ({
  currencyAmount,
  currencyPerHour,
  className,
  ...props
}: Props) => {
  const navigate = useNavigate();

  const { gameIsRun } = useGames();

  const onOpenWalletClick = () => {
    if (gameIsRun !== null) {
      return;
    }

    navigate(PolPickPages.WALLET);
  };

  return (
    <div
      onClick={onOpenWalletClick}
      className={mergeClassNames(style.meteorWidget, className)}
      {...props}
    >
      <BoxComponent
        boxColor="blue"
        boxContent={
          <div className={style.meteorContent}>
            <div className={style.imageContainer}>
              <img
                width={48}
                height={48}
                className={style.image}
                src={meteorImage}
                alt="Meteor"
              />
            </div>

            <div className={style.meteorCardContent}>
              <span className={style.cardText}>
                {currencyAmount.toFixed(6)}
              </span>

              <Badge className={style.badge} value={currencyPerHour} />
            </div>
          </div>
        }
      />
    </div>
  );
};
