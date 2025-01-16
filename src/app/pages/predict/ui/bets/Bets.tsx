import { DetailedHTMLProps, HTMLAttributes } from "react";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { Pointer, SliderComponent } from "../../../../components/slider/Slider";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { ImageWrapper } from "../../../../components/image-wrapper/ImageWrapper";

import archive from "../../../../../assets/img/webp/archive.webp";

import style from "./Bets.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly betsDisabled: boolean;
  readonly bet: number;
  readonly pointerData: Pointer[];
  readonly onBetChange: (value: number) => void;
};

export const Bets = ({
  bet,
  betsDisabled,
  onBetChange,
  pointerData,
  className,
  ...props
}: Props) => {
  return (
    <div className={mergeClassNames(style.bets, className)} {...props}>
      <div className={style.betsHeader}>
        <span className={style.betsTitle}>BET</span>

        <ButtonCommon buttonColor="secondary" buttonBorderRadius="8px">
          <div className={style.buttonContent}>
            <span className={style.buttonTitle}>bets</span>

            <ImageWrapper
              width={10}
              height={10}
              top={-33}
              right={-23}
              bottom={0}
              left={-25}
            >
              <img src={archive} />
            </ImageWrapper>
          </div>
        </ButtonCommon>
      </div>

      <SliderComponent
        disabled={betsDisabled}
        value={bet}
        pointerData={pointerData}
        onChange={onBetChange}
      />
    </div>
  );
};
