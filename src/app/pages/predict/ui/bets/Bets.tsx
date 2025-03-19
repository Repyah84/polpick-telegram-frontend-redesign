import { DetailedHTMLProps, HTMLAttributes } from "react";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { Pointer, SliderComponent } from "../../../../components/slider/Slider";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { ImageWrapper } from "../../../../components/image-wrapper/ImageWrapper";
import { PolPickGame } from "../../../../types/game";
import { usePopup } from "../../../../hooks/popup";

import archive from "../../../../../assets/img/webp/archive.webp";

import style from "./Bets.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly betsDisabled: boolean;
  readonly bet: number;
  readonly pointerData: Pointer[];
  readonly betsHistory: PolPickGame[];
  readonly onBetChange: (value: number) => void;
  readonly isSliderActive?: (active: boolean) => void;
};

export const Bets = ({
  bet,
  betsDisabled,
  betsHistory,
  onBetChange,
  pointerData,
  isSliderActive,
  className,
  ...props
}: Props) => {
  const { openPopup } = usePopup();

  const onBetsHistoryClick = () => {
    openPopup({
      type: "bets-history",
      data: betsHistory,
    });
  };

  return (
    <div className={mergeClassNames(style.bets, className)} {...props}>
      <div className={style.betsHeader}>
        <span className={style.betsTitle}>BET</span>

        <ButtonCommon
          onClick={onBetsHistoryClick}
          buttonColor="secondary"
          buttonBorderRadius="8px"
        >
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

      {pointerData.length > 0 && (
        <div className={style.sliderContainer}>
          <SliderComponent
            disabled={betsDisabled}
            value={bet}
            pointerData={pointerData}
            onChange={onBetChange}
            isActive={isSliderActive}
          />
        </div>
      )}
    </div>
  );
};
