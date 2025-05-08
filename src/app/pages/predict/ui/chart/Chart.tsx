/* eslint-disable @typescript-eslint/no-explicit-any */
import * as d3 from "d3";

import {
  CSSProperties,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { PointWithPriceDifference } from "./ui/point-with-price-difference/PointWithPriceDifference";
import { FlagLine } from "./ui/FlagLine";
import { PriceLineWithLabel } from "./ui/PriceLineWithLabel";
import { PolPickChartDataPoint } from "./types/data";
import { formatPrice } from "../../../../utils/format-price";
import { calculatePercentageDifference } from "../../../../utils/calculate-percentage-difference";
import { GameActionTime } from "../../../../types/game-type";

import styles from "./Chart.module.scss";

interface ChartProps {
  readonly data: PolPickChartDataPoint[];
  readonly height: number;
  readonly isBlur: boolean;
  readonly isGameRun: boolean;
  readonly game: GameActionTime;
  readonly gameEndDelay: number;
  readonly price: number;
  readonly gameDuration: number;
}

const TRANSITION_DURATION = 1000;
const GREY_COLOR = "rgba(255, 255, 255, 0.52)";
const GREEN_COLOR = "rgba(53, 208, 106, 1)";
const RED_COLOR = "rgba(232, 81, 81, 1)";

const OFFSET = 20;
const FLAG_OFFSET = OFFSET;
const LINE_OFFSET = 50;
const PRICE_BLOCK_OFFSET = 90;

const MARGIN_RIGHT = 150;

export const Chart = ({
  data,
  height,
  isBlur,
  isGameRun,
  game,
  price,
  gameDuration,
}: ChartProps) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const lineRef = useRef<SVGPathElement | null>(null);
  const areaRef = useRef<SVGPathElement | null>(null);
  const rectRef = useRef<SVGRectElement | null>(null);
  const areaGradientRef = useRef<SVGLinearGradientElement | null>(null);
  const finishFlagRef = useRef<SVGSVGElement | null>(null);
  const startFlagRef = useRef<SVGSVGElement | null>(null);
  const selectedPriceBlockRef = useRef<SVGSVGElement | null>(null);
  const firstLineRef = useRef<SVGLineElement | null>(null);
  const secondLineRef = useRef<SVGLineElement | null>(null);

  const yAxisGroupRef = useRef<any>(null);

  const xScale = useRef<any>(null);
  const yScale = useRef<any>(null);

  const YMin = useRef<any>(null);
  const YMax = useRef<any>(null);

  const animationOffset = useRef<null | number>(null);

  const [isPending, setIsPending] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [pointWithPriceLabelPosition, setPointWithPriceLabelPosition] =
    useState<PolPickChartDataPoint>({
      x: 0,
      y: 0,
    });

  const lastPrice = useMemo(() => data[data.length - 1]?.y ?? 0, [data]);

  const isPriceLessSelected = useMemo(
    () => (lastPrice ?? 0) < (price ?? 0),
    [lastPrice, price]
  );

  const color = useMemo(() => {
    if (game === "up") {
      return price <= lastPrice ? GREEN_COLOR : RED_COLOR;
    }

    if (game === "down") {
      return price > lastPrice ? RED_COLOR : GREEN_COLOR;
    }

    return GREY_COLOR;
  }, [price, game, lastPrice]);

  const getWidth = useCallback(() => {
    if (svgRef.current === null) {
      return 0;
    }

    const element = svgRef.current;

    return element.getBoundingClientRect().width;
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsPending(false);
    }, 2000);

    return () => {
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    if (data.length === 0) {
      return;
    }

    const $line = d3.select(lineRef.current);
    const $area = d3.select(areaRef.current);
    const $rect = d3.select(rectRef.current);

    const width = getWidth();

    YMin.current = d3.min(data, (d) => d.y) as any;
    YMax.current = d3.max(data, (d) => d.y) as any;

    xScale.current = d3.scaleLinear(
      [data.length - 11, data.length - 1],
      [0, width - MARGIN_RIGHT]
    );

    yScale.current = d3.scaleLinear(
      [YMin.current - 20, YMax.current + 20],
      [height - 10, 0]
    );

    const xSc = xScale.current;
    const ySc = yScale.current;

    const xScaleValue = xSc(data.length - 1) - xSc(data.length - 2);

    const area = d3
      .area()
      .x((_d, i) => {
        return xSc(i);
      })
      .y0(height)
      .y1((d: any) => {
        return ySc(d.y);
      });

    const line = d3.line(
      (_d, i) => xSc(i),
      (d: any) => ySc(d.y)
    );

    $rect.attr("width", xSc(data.length - 1));
    $line.attr("d", line(data));
    $area.attr("d", area(data as any));

    $line
      .transition()
      .duration(0)
      .attr("transform", `translate(${xScaleValue})`)
      .on("end", () => {
        $line
          .transition()
          .ease(d3.easeLinear)
          .duration(TRANSITION_DURATION)
          .attr("transform", `translate(0)`);
      });

    $area
      .transition()
      .duration(0)
      .attr("transform", `translate(${xScaleValue})`)
      .on("end", () => {
        $area
          .transition()
          .ease(d3.easeLinear)
          .duration(TRANSITION_DURATION)
          .attr("transform", `translate(0)`);
      });

    setPointWithPriceLabelPosition({
      x: xSc(data.length - 1),
      y: ySc(Math.round(data[data.length - 1].y)) - height - 8,
    });
  }, [data, height, getWidth]);

  useEffect(() => {
    if (data.length === 0 || !xScale.current || !yScale.current) {
      return;
    }

    const $line = d3.select(lineRef.current);
    const $yAxisGroup = d3.select(yAxisGroupRef.current);
    const $areaGradient = d3.select(areaGradientRef.current);

    const width = getWidth();

    const xSc = xScale.current;
    const ySc = yScale.current;

    const stops = $areaGradient.selectAll("stop");

    if (!isGameRun) {
      $line.attr("stroke", GREY_COLOR);
      stops.transition().duration(100).attr("stop-color", GREY_COLOR);
    } else {
      if (isPriceLessSelected)
        stops.transition().duration(100).attr("stop-color", RED_COLOR);
      else stops.transition().duration(100).attr("stop-color", GREEN_COLOR);

      if (isPriceLessSelected) $line.attr("stroke", RED_COLOR);
      else $line.attr("stroke", GREEN_COLOR);
    }

    $yAxisGroup.attr("transform", `translate(${width - 43}, 0)`).call(
      d3
        .axisRight(ySc)
        .scale(ySc)
        .ticks(6)
        .tickFormat((d) => formatPrice(d as number))
        .tickSizeOuter(-width - 60)
        .tickSizeInner(-width - 60)
    );

    $areaGradient.attr("y1", ySc(YMax.current));

    const xScaleValue = xSc(data.length - 1) - xSc(data.length - 2);

    const aOs = animationOffset.current;

    if (aOs !== null) {
      const $startLine = d3.select(startFlagRef.current);
      const $finishLine = d3.select(finishFlagRef.current);
      const $selectedPrice = d3.select(firstLineRef.current);
      const $selectedPriceBlock = d3.select(selectedPriceBlockRef.current);
      const $selectedRef = d3.select(secondLineRef.current);

      const offset = xSc(data.length - aOs);
      const offsetTime = (gameDuration / 1000) * xScaleValue;

      $selectedPrice
        .transition()
        .duration(1000)
        .ease(d3.easeLinear)
        .attr("x1", offset + OFFSET)
        .attr("x2", offset + LINE_OFFSET)
        .attr("y1", ySc(price))
        .attr("y2", ySc(price));

      $selectedPriceBlock
        .transition()
        .ease(d3.easeLinear)
        .duration(1000)
        .attr("x", Math.max(0, offset + LINE_OFFSET))
        .attr("y", ySc(price) - 12);

      $selectedRef
        .transition()
        .ease(d3.easeLinear)
        .duration(1000)
        .attr("x1", offset + OFFSET + PRICE_BLOCK_OFFSET)
        .attr("x2", offset + OFFSET + 10 + offsetTime)
        .attr("y1", ySc(price))
        .attr("y2", ySc(price));

      $startLine
        .transition()
        .ease(d3.easeLinear)
        .duration(TRANSITION_DURATION)
        .attr("x", offset - FLAG_OFFSET);

      $finishLine
        .transition()
        .ease(d3.easeLinear)
        .duration(TRANSITION_DURATION)
        .attr("x", offset - FLAG_OFFSET + 10 + offsetTime);

      animationOffset.current = aOs + 1;
    }
  }, [
    data,
    price,
    height,
    isGameRun,
    gameDuration,
    isPriceLessSelected,
    getWidth,
  ]);

  useEffect(() => {
    if (!xScale.current || !yScale.current || !isGameRun) {
      return;
    }

    const $startLine = d3.select(startFlagRef.current);
    const $finishLine = d3.select(finishFlagRef.current);
    const $selectedPrice = d3.select(firstLineRef.current);
    const $selectedPriceBlock = d3.select(selectedPriceBlockRef.current);
    const $selectedRef = d3.select(secondLineRef.current);

    const xSc = xScale.current;
    const ySc = yScale.current;

    const offset = xSc(data.length - 2);
    const chain = xSc(data.length - 1) - xSc(data.length - 2);
    const offsetTime = (gameDuration / 1000) * chain;

    /**
     * Position first line
     */
    $selectedPrice
      .attr("x1", offset + OFFSET)
      .attr("x2", offset + LINE_OFFSET)
      .attr("y1", ySc(price))
      .attr("y2", ySc(price));
    /**
     * Position price block
     */
    $selectedPriceBlock
      .attr("x", Math.max(0, offset + LINE_OFFSET))
      .attr("y", ySc(price) - 12);
    /**
     * Position second line
     */
    $selectedRef
      .attr("x1", offset + OFFSET + PRICE_BLOCK_OFFSET)
      .attr("x2", offset + OFFSET - 10 + offsetTime)
      .attr("y1", ySc(price))
      .attr("y2", ySc(price));
    /**
     * Position configurations for start lines
     */
    $startLine.attr("x", offset - FLAG_OFFSET);
    /**
     * Position configurations for finish lines
     */
    $finishLine.attr("x", offset - FLAG_OFFSET - 10 + offsetTime);

    animationOffset.current = 3;

    setIsVisible(true);

    return () => {
      animationOffset.current = null;

      setIsVisible(false);
    };
  }, [isGameRun]);

  return (
    <div
      style={
        {
          width: "100%",
          filter: isBlur || isPending ? "blur(5px)" : "none",
          "--polpick-chart-color": color,
          "--polpick-chart-animation-step-time": `${TRANSITION_DURATION}ms`,
        } as CSSProperties
      }
    >
      <svg ref={svgRef} width="100%" height={height}>
        <defs>
          <clipPath id="clip">
            <rect ref={rectRef} height={height} />
          </clipPath>

          <linearGradient
            ref={areaGradientRef}
            id="area-gradient"
            x1="573.435"
            x2="574.608"
            y2={180}
            gradientUnits="userSpaceOnUse"
          >
            <stop stopOpacity="0.82" />
            <stop offset="1" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g className={styles.wrapper} ref={yAxisGroupRef} />

        <g clipPath={"url(#clip)"}>
          <path ref={areaRef} fill={"url(#area-gradient)"} />
          <path ref={lineRef} fill="none" strokeWidth={2} />
        </g>

        <g className={styles.gameElement} is-visible={isVisible.toString()}>
          {isGameRun && <FlagLine ref={startFlagRef} />}
        </g>

        <g className={styles.gameElement} is-visible={isVisible.toString()}>
          {isGameRun && <FlagLine ref={finishFlagRef} isFinish={true} />}
        </g>

        <g className={styles.gameElement} is-visible={isVisible.toString()}>
          {isGameRun && (
            <PriceLineWithLabel
              selectedPrice={price}
              ref={firstLineRef}
              selectedPriceBlockRef={selectedPriceBlockRef}
              selectedRef={secondLineRef}
            />
          )}
        </g>
      </svg>

      <PointWithPriceDifference
        gameIsRun={isGameRun}
        value={calculatePercentageDifference(price, lastPrice)}
        x={pointWithPriceLabelPosition.x}
        y={pointWithPriceLabelPosition.y}
      />
    </div>
  );
};
