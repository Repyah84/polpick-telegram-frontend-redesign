import { useState, useRef, useEffect, memo } from "react";
import { findClosestNumber } from "../../utils/find-closes-number";
import { ImageWrapper } from "../image-wrapper/ImageWrapper";

import coinSvg from "../../../assets/img/webp/coin.webp";

import style from "./Slider.module.scss";

export interface Pointer {
  readonly position: number;
  readonly value: number;
}

interface CustomSliderProps {
  readonly min?: number;
  readonly max?: number;
  readonly disabled?: boolean;
  readonly pointerData: Pointer[];
  readonly value?: number;
  readonly onChange?: (value: number) => void;
  readonly isActive?: (active: boolean) => void;
}

export const SliderComponent = memo(
  ({
    min = 0,
    max = 100,
    disabled = false,
    pointerData,
    value,
    onChange,
    isActive,
  }: CustomSliderProps) => {
    const sliderRef = useRef<HTMLDivElement | null>(null);
    const isDragging = useRef<boolean>(false);

    const [sliderValue, setSliderValue] = useState<number>(
      pointerData.find(({ value: v }) => v === value)?.position ||
        pointerData[0].position
    );

    const onWidgetActive = () => {
      if (isActive !== undefined) {
        isActive(true);
      }
    };

    const handleMouseMove = (event: MouseEvent | TouchEvent) => {
      requestAnimationFrame(() => {
        if (!isDragging.current || !sliderRef.current || disabled) {
          return;
        }

        const slider = sliderRef.current;

        const rect = slider.getBoundingClientRect();

        let clientX: number;

        if (event instanceof TouchEvent) {
          clientX = event.touches[0].clientX;
        } else if (event instanceof MouseEvent) {
          clientX = event.clientX;
        } else {
          return;
        }

        const x = clientX - rect.left;

        let newValue = Math.round((x / rect.width) * (max - min) + min);

        if (newValue < min) {
          newValue = min;
        }

        if (newValue > max) {
          newValue = max;
        }

        setSliderValue(newValue);
      });
    };

    const onPointClick = (value: number) => {
      if (disabled) {
        return;
      }

      setSliderValue(value);
    };

    const handleMouseDown = () => {
      if (disabled) {
        return;
      }

      isDragging.current = true;
    };

    const handleMouseUp = () => {
      if (disabled) {
        return;
      }

      if (isActive !== undefined) {
        isActive(false);
      }

      isDragging.current = false;

      setSliderValue((value) => {
        return findClosestNumber(
          pointerData.map(({ position }) => position),
          value
        );
      });
    };

    useEffect(() => {
      if (
        !pointerData.some(({ position }) => position === sliderValue) ||
        disabled
      ) {
        return;
      }

      const dataItem = pointerData.find(
        ({ position }) => position === sliderValue
      );

      if (dataItem === undefined || onChange === undefined) {
        return;
      }

      onChange(dataItem.value);
    }, [sliderValue, pointerData, disabled, onChange]);

    useEffect(() => {
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("touchend", handleMouseUp);
      window.addEventListener("touchmove", handleMouseMove);

      return () => {
        window.removeEventListener("mouseup", handleMouseUp);
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("touchend", handleMouseUp);
        window.removeEventListener("touchmove", handleMouseMove);
      };
    }, []);

    const position = ((max - sliderValue) / (max - min)) * -100;

    return (
      <div
        ref={sliderRef}
        is-disabled={disabled.toString()}
        className={style.customSlider}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        <div className={style.lineContainer}>
          <div
            style={{
              translate: `${position}% 0`,
            }}
            className={style.line}
          />
        </div>

        <div
          className={style.thumbContainer}
          style={{
            translate: `${position}% 0`,
          }}
        >
          <div className={style.customSliderThumb}>
            <div
              onTouchStart={onWidgetActive}
              onMouseDown={onWidgetActive}
              className={style.customSliderThumbWidget}
            >
              <ImageWrapper
                width={20}
                height={20}
                top={-6}
                right={-2}
                bottom={0}
                left={-6}
              >
                <img src={coinSvg} />
              </ImageWrapper>

              {value}
            </div>
          </div>
        </div>

        {pointerData.map(({ position, value }) => (
          <div
            is-hidden={(sliderValue !== position && disabled).toString()}
            key={position}
            onClick={() => onPointClick(position)}
            style={{
              left: `${position}%`,
            }}
            className={style.pointer}
          >
            <div
              is-active={(position <= sliderValue).toString()}
              className={style.dot}
            />

            <div
              is-active={(position === sliderValue).toString()}
              className={style.coins}
            >
              <ImageWrapper
                width={9}
                height={9}
                top={-7}
                right={-3}
                bottom={0}
                left={-7}
              >
                <img src={coinSvg} alt="coin" />
              </ImageWrapper>

              <span>{value}</span>
            </div>
          </div>
        ))}
      </div>
    );
  }
);
