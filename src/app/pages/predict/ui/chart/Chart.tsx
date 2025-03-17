import { CSSProperties, FC, useEffect, useMemo, useRef, useState } from "react";
import * as d3 from "d3";

import { PointWithPriceDifference } from "./ui/point-with-price-difference/PointWithPriceDifference";
import { FlagLine } from "./ui/FlagLine";
import { PriceLineWithLabel } from "./ui/PriceLineWithLabel";

import { formatPrice } from "../../../../utils/format-price";
import { calculatePercentageDifference } from "../../../../utils/calculate-percentage-difference";

import { GameActionTime } from "../../../../types/game-type";

import styles from "./Chart.module.scss";

import { PolPickChartDataPoint } from "./types/data";

interface ChartProps {
  readonly data: PolPickChartDataPoint[];
  readonly height: number;
  readonly isBlur: boolean;
  readonly isGameRun: boolean;
  readonly game: GameActionTime;
  readonly gameEndDelay: number;
  readonly price: number;
}

const TRANSITION_DURATION = 1200;
const GREY_COLOR = "rgba(255, 255, 255, 0.52)";
const GREEN_COLOR = "rgba(53, 208, 106, 1)";
const RED_COLOR = "rgba(232, 81, 81, 1)";

export const Chart: FC<ChartProps> = ({
  data,
  height,
  isBlur,
  isGameRun,
  game,
  price,
}) => {
  const svgRef = useRef<any>(null);
  const lineRef = useRef<any>(null);
  const areaRef = useRef<any>(null);
  const yAxisGroupRef = useRef<any>(null);
  const rectRef = useRef<any>(null);
  const areaGradientRef = useRef<any>(null);
  const finishFlagRef = useRef<any>(null);
  const startFlagRef = useRef<any>(null);
  const selectedPriceBlockRef = useRef<any>(null);
  const firstLineRef = useRef<any>(null);
  const secondLineRef = useRef<any>(null);
  const lastPrice = data[data.length - 1].y ?? 0;
  const isPriceLessSelected = (lastPrice ?? 0) < (price ?? 0);
  const [currDate, setCurrDate] = useState(0);
  const [isPending, setIsPending] = useState(true);
  const [gameIsRun, setGameIsRun] = useState(false);
  const [pointWithPriceLabelPosition, setPointWithPriceLabelPosition] =
    useState<PolPickChartDataPoint>({
      x: 0,
      y: 0,
    });
  const width = svgRef?.current?.clientWidth ?? 0;
  const [selectedTimeStart, setSelectedTimeStart] = useState<number | null>(
    null
  );

  // Blur effect
  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsPending(false);
    }, 3000);

    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const currDate = Date.now();

      setCurrDate(currDate);
    });

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const currDate = Date.now();
    const $line = d3.select(lineRef.current);
    const $area = d3.select(areaRef.current);
    const $rect = d3.select(rectRef.current);
    const $yAxisGroup = d3.select(yAxisGroupRef.current);
    const $areaGradient = d3.select(areaGradientRef.current);
    const $stops = $areaGradient.selectAll("stop");
    const $startLine = d3.select(startFlagRef.current);
    const $finishLine = d3.select(finishFlagRef.current);
    const $selectedPrice = d3.select(firstLineRef.current);
    const $selectedPriceBlock = d3.select(selectedPriceBlockRef.current);
    const $selectedRef = d3.select(secondLineRef.current);
    const xScale = d3.scaleTime().range([0, width]);
    const YMin = d3.min(data, (d) => d.y) as any;
    const YMax = d3.max(data, (d) => d.y) as any;
    const yScale = d3
      .scaleLinear()
      .domain([YMin - 20, YMax + 20])
      .range([height - 10, 0]);

    if (!isGameRun) {
      $line.attr("stroke", GREY_COLOR);
      $stops.transition().duration(100).attr("stop-color", GREY_COLOR);
    } else {
      if (isPriceLessSelected)
        $stops.transition().duration(100).attr("stop-color", RED_COLOR);
      else $stops.transition().duration(100).attr("stop-color", GREEN_COLOR);

      if (isPriceLessSelected) $line.attr("stroke", RED_COLOR);
      else $line.attr("stroke", GREEN_COLOR);
    }

    $yAxisGroup.attr("transform", `translate(${width - 43}, 0)`).call(
      d3
        .axisRight(yScale)
        .scale(yScale)
        .ticks(6)
        .tickFormat((d) => formatPrice(d as number))
        .tickSizeOuter(-width - 60)
        .tickSizeInner(-width - 60)
    );

    const area = d3
      .area()
      .x((d: any) => {
        return xScale(d.x);
      })
      .y0(height)
      .y1((d: any) => {
        return yScale(d.y);
      });
    const line = d3.line(
      (d) => xScale(d.x),
      (d: any) => yScale(d.y)
    );

    xScale.domain([currDate - 10000, currDate + 5000]);
    $rect.attr("width", xScale(currDate - TRANSITION_DURATION));
    $areaGradient.attr("y1", yScale(YMax));
    $line.attr("d", line(data));
    $area.attr("d", area(data as any));

    const xScaleValue = currDate - 10000;

    $line
      .transition()
      .duration(TRANSITION_DURATION)
      .ease(d3.easeLinear)
      .attr("transform", `translate(${xScale(xScaleValue)})`);

    $area
      .transition()
      .duration(TRANSITION_DURATION)
      .ease(d3.easeLinear)
      .attr("transform", `translate(${xScale(xScaleValue)})`);

    setPointWithPriceLabelPosition({
      x: xScale(currDate - 1200),
      y: -height + yScale(lastPrice + 3),
    });

    if (selectedTimeStart) {
      // first line
      $selectedPrice
        .attr("x1", xScale(selectedTimeStart + 1850))
        .attr("x2", xScale(selectedTimeStart + 3900))
        .attr("y1", yScale(price))
        .attr("y2", yScale(price));

      // price block
      $selectedPriceBlock
        .attr("x", Math.max(0, xScale(selectedTimeStart) + 90))
        .attr("y", yScale(price) - 12);

      // second line
      $selectedRef
        .attr("x1", xScale(selectedTimeStart + 6350))
        .attr("x2", xScale(selectedTimeStart + 12350))
        .attr("y1", yScale(price))
        .attr("y2", yScale(price));

      // Position configurations for start and finish lines
      $startLine
        .transition()
        .duration(100)
        .attr("x", xScale(selectedTimeStart));
      $finishLine
        .transition()
        .duration(100)
        .attr("x", xScale(selectedTimeStart + 10000 + 500));
    }
  }, [data, price, currDate, selectedTimeStart]);

  useEffect(() => {
    if (game === null) {
      setGameIsRun(false);

      return;
    }

    setSelectedTimeStart(Date.now() - 2500);
    setGameIsRun(true);
  }, [game]);

  const color = useMemo(() => {
    if (game === "up") {
      return price <= lastPrice ? GREEN_COLOR : RED_COLOR;
    }

    if (game === "down") {
      return price >= lastPrice ? RED_COLOR : GREEN_COLOR;
    }

    return GREY_COLOR;
  }, [data, price, game]);

  return (
    <div
      style={
        {
          width: "100%",
          filter: isBlur || isPending ? "blur(5px)" : "none",
          "--polpick-chart-color": color,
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

        {isGameRun && <FlagLine ref={startFlagRef} />}

        {gameIsRun && <FlagLine ref={finishFlagRef} isFinish />}

        {gameIsRun && (
          <PriceLineWithLabel
            selectedPrice={price}
            ref={firstLineRef}
            selectedPriceBlockRef={selectedPriceBlockRef}
            selectedRef={secondLineRef}
          />
        )}
      </svg>

      <PointWithPriceDifference
        gameIsRun={gameIsRun}
        value={calculatePercentageDifference(price, lastPrice)}
        x={pointWithPriceLabelPosition.x}
        y={pointWithPriceLabelPosition.y}
      />
    </div>
  );
};
