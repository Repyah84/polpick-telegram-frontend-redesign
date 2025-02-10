import { BoxComponent } from "../../../../components/box/Box";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { DetailedHTMLProps, HTMLAttributes } from "react";
import { CountAnimation } from "../../../../components/count-animation/CountAnimation";

import rocketCoinImage from "../../../../../assets/img/webp/rocket-coin.webp";

import style from "./Rocket.module.scss";

interface Props
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  readonly currencyAmount: number;
}

export const RocketWidget = ({
  currencyAmount,
  className,
  ...props
}: Props) => {
  return (
    <div {...props} className={mergeClassNames(style.rocketWidget, className)}>
      <BoxComponent
        boxColor="orange"
        boxContent={
          <div className={style.rocketContent}>
            <div className={style.imageContainer}>
              <img
                height={77}
                className={style.image}
                src={rocketCoinImage}
                alt="Meteor"
              />
            </div>

            <div className={style.rocketCardContent}>
              <CountAnimation duration={2000} value={currencyAmount} />
            </div>
          </div>
        }
      />
    </div>
  );
};
