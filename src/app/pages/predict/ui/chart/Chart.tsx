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
}

const TRANSITION_DURATION = 1000;
const GREY_COLOR = "rgba(255, 255, 255, 0.52)";
const GREEN_COLOR = "rgba(53, 208, 106, 1)";
const RED_COLOR = "rgba(232, 81, 81, 1)";

export const Chart = ({
  data,
  height,
  isBlur,
  isGameRun,
  game,
  price,
}: ChartProps) => {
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

  const xScale = useRef<d3.ScaleTime<number, number, never>>();
  const yScale = useRef<d3.ScaleLinear<number, number, never>>();

  const [isPending, setIsPending] = useState(true);
  const [selectedTimeStart, setSelectedTimeStart] = useState<number | null>(
    null
  );
  const [pointWithPriceLabelPosition, setPointWithPriceLabelPosition] =
    useState<PolPickChartDataPoint>({
      x: 0,
      y: 0,
    });

  const lastPrice = useMemo(() => data[data.length - 2]?.y ?? 0, [data]);

  const isPriceLessSelected = useMemo(
    () => (lastPrice ?? 0) < (price ?? 0),
    [lastPrice, price]
  );

  const color = useMemo(() => {
    if (game === "up") {
      return price <= lastPrice ? GREEN_COLOR : RED_COLOR;
    }

    if (game === "down") {
      return price >= lastPrice ? RED_COLOR : GREEN_COLOR;
    }

    return GREY_COLOR;
  }, [price, game, lastPrice]);

  const getWidth = useCallback(() => {
    if (!svgRef.current) {
      return 0;
    }

    const element = svgRef.current as HTMLElement;

    return element.getBoundingClientRect().width;
  }, []);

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
    const currDate = Date.now();

    const width = getWidth();

    const $line = d3.select(lineRef.current);
    const $area = d3.select(areaRef.current);
    const $rect = d3.select(rectRef.current);
    const $yAxisGroup = d3.select(yAxisGroupRef.current);
    const $areaGradient = d3.select(areaGradientRef.current);

    const $stops = $areaGradient.selectAll("stop");

    const YMin = d3.min(data, (d) => d.y) as any;
    const YMax = d3.max(data, (d) => d.y) as any;

    xScale.current = d3.scaleTime().range([0, width]);
    yScale.current = d3
      .scaleLinear()
      .domain([YMin - 20, YMax + 20])
      .range([height - 10, 0]);

    const xSc = xScale.current;
    const ySc = yScale.current;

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
        .axisRight(ySc)
        .scale(ySc)
        .ticks(6)
        .tickFormat((d) => formatPrice(d as number))
        .tickSizeOuter(-width - 60)
        .tickSizeInner(-width - 60)
    );

    const area = d3
      .area()
      .x((d: any) => {
        return xSc(d.x);
      })
      .y0(height)
      .y1((d: any) => {
        return ySc(d.y);
      });

    const line = d3.line(
      (d) => xSc(d.x),
      (d: any) => ySc(d.y)
    );

    xSc.domain([currDate - 10000, currDate + 5000]);
    $rect.attr("width", xSc(currDate - TRANSITION_DURATION));
    $areaGradient.attr("y1", ySc(YMax));
    $line.attr("d", line(data));
    $area.attr("d", area(data as any));

    const xScaleValue = currDate - 9000;

    $line
      .transition()
      .duration(0)
      .attr("transform", `translate(${xSc(xScaleValue)})`)
      .on("end", () => {
        $line
          .transition()
          .ease(d3.easeLinear)
          .duration(TRANSITION_DURATION)
          .attr("transform", `translate(${xSc(currDate - 10000)})`);
      });

    $area
      .transition()
      .duration(0)
      .attr("transform", `translate(${xSc(xScaleValue)})`)
      .on("end", () => {
        $area
          .transition()
          .ease(d3.easeLinear)
          .duration(TRANSITION_DURATION)
          .attr("transform", `translate(${xSc(currDate - 10000)})`);
      });

    setPointWithPriceLabelPosition({
      x: xSc(currDate - TRANSITION_DURATION),
      y: ySc(lastPrice + 3) - height,
    });

    if (selectedTimeStart) {
      const $startLine = d3.select(startFlagRef.current);
      const $finishLine = d3.select(finishFlagRef.current);
      const $selectedPrice = d3.select(firstLineRef.current);
      const $selectedPriceBlock = d3.select(selectedPriceBlockRef.current);
      const $selectedRef = d3.select(secondLineRef.current);

      const xSc = xScale.current;
      const ySc = yScale.current;

      /**
       * first line
       */
      $selectedPrice
        .transition()
        .duration(1000)
        .ease(d3.easeLinear)
        .attr("x1", xSc(selectedTimeStart + 1850))
        .attr("x2", xSc(selectedTimeStart + 3900))
        .attr("y1", ySc(price))
        .attr("y2", ySc(price));
      /**
       * price block
       */
      $selectedPriceBlock
        .transition()
        .ease(d3.easeLinear)
        .duration(1000)
        .attr("x", Math.max(0, xSc(selectedTimeStart) + 90))
        .attr("y", ySc(price) - 12);
      /**
       *  second line
       */
      $selectedRef
        .transition()
        .ease(d3.easeLinear)
        .duration(1000)
        .attr("x1", xSc(selectedTimeStart + 6350))
        .attr("x2", xSc(selectedTimeStart + 11700))
        .attr("y1", ySc(price))
        .attr("y2", ySc(price));
      /**
       * Position configurations for start  lines
       */
      $startLine
        .transition()
        .ease(d3.easeLinear)
        .duration(TRANSITION_DURATION)
        .attr("x", xSc(selectedTimeStart));
      /**
       * Position configurations for  finish lines
       */
      $finishLine
        .transition()
        .ease(d3.easeLinear)
        .duration(TRANSITION_DURATION)
        .attr("x", xSc(selectedTimeStart + 10000));
    }
  }, [
    data,
    price,
    height,
    isGameRun,
    lastPrice,
    isPriceLessSelected,
    selectedTimeStart,
    getWidth,
  ]);

  useEffect(() => {
    if (!xScale.current || !yScale.current || !isGameRun) {
      return;
    }

    const selectedTimeStart = Date.now() - 2500;

    const $startLine = d3.select(startFlagRef.current);
    const $finishLine = d3.select(finishFlagRef.current);
    const $selectedPrice = d3.select(firstLineRef.current);
    const $selectedPriceBlock = d3.select(selectedPriceBlockRef.current);
    const $selectedRef = d3.select(secondLineRef.current);

    const xSc = xScale.current;
    const ySc = yScale.current;

    /**
     * first line
     */
    $selectedPrice
      .attr("x1", xSc(selectedTimeStart + 1850))
      .attr("x2", xSc(selectedTimeStart + 3900))
      .attr("y1", ySc(price))
      .attr("y2", ySc(price));
    /**
     * price block
     */
    $selectedPriceBlock
      .attr("x", Math.max(0, xSc(selectedTimeStart) + 90))
      .attr("y", ySc(price) - 12);
    /**
     *  second line
     */
    $selectedRef
      .attr("x1", xSc(selectedTimeStart + 6350))
      .attr("x2", xSc(selectedTimeStart + 12350))
      .attr("y1", ySc(price))
      .attr("y2", ySc(price));
    /**
     * Position configurations for start  lines
     */
    $startLine.attr("x", xSc(selectedTimeStart));
    /**
     * Position configurations for  finish lines
     */
    $finishLine.attr("x", xSc(selectedTimeStart + 10000));

    setSelectedTimeStart(selectedTimeStart);

    return () => {
      setSelectedTimeStart(null);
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

        {isGameRun && <FlagLine ref={startFlagRef} />}

        {isGameRun && <FlagLine ref={finishFlagRef} isFinish={true} />}

        {isGameRun && (
          <PriceLineWithLabel
            selectedPrice={price}
            ref={firstLineRef}
            selectedPriceBlockRef={selectedPriceBlockRef}
            selectedRef={secondLineRef}
          />
        )}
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
