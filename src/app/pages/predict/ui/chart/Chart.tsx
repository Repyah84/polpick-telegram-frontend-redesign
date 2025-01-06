/* eslint-disable @typescript-eslint/no-unused-expressions */
import ReactApexChart from "react-apexcharts";

import { CSSProperties, memo, useEffect, useRef, useState } from "react";

import { StartPointComponent } from "./ui/start-point/StartPoint";
import { EndpointComponent } from "./ui/end-point/EndPoint";
import { PolPickChartDataPoint } from "./types/data";
import { PointContainerComponent } from "./ui/point-container/PointContainer";
import { TabletComponent } from "./ui/tablet/Tablet";
import { BidLabelComponent } from "./ui/bid-label/BidLabel";
import { GameActionTime } from "../../../../types/game-type";
import { calculatePercentageDifference } from "../../../../utils/calculate-percentage-difference";

import style from "./Chart.module.scss";

interface Position {
  x: number;
  y: number;
}

interface ChartData {
  options: ApexCharts.ApexOptions;
  data: PolPickChartDataPoint[];
}

interface Props {
  readonly time: number;
  readonly price: number;
  readonly game: GameActionTime;
  readonly data: PolPickChartDataPoint[];
  readonly isBlur: boolean;
  readonly gameEndDelay?: number;
}

const DELAY = 1000;
const HOST_MAX_WIDTH = 369;

const Chart = memo(({ options, data }: ChartData) => {
  return (
    <ReactApexChart
      type="line"
      options={options}
      series={[{ data }]}
      height="100%"
    />
  );
});

export const ChartComponent = memo(
  ({ time, game, data, price, isBlur, gameEndDelay = 0 }: Props) => {
    const pointSelector = ".apexcharts-series-markers";
    const itemOffset = 6;

    const hostPositionRef = useRef(null);
    const dataPointStartReIndex = useRef<null | number>(null);
    const gameStateRef = useRef<GameActionTime>(game);
    const animationTimeRef = useRef<number>(0);
    const showFinishTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const offsetPosition = useRef<number>(0);

    const [pending, setPending] = useState(true);
    const [showFinish, setShowFinish] = useState(false);
    const [color, setColor] = useState("--polpick-chart-color-def");
    const [gameIsRun, setGameIsRun] = useState(false);
    const [labelPosition, setLabelPosition] = useState<Position>({
      x: 0,
      y: 0,
    });
    const [startPoint, setStartPoint] = useState<Position>({
      x: 0,
      y: 0,
    });

    const difference = calculatePercentageDifference(
      price,
      data[data.length - 1].y
    );

    const getOffset = () => {
      if (
        hostPositionRef.current === null ||
        hostPositionRef.current === undefined
      ) {
        return;
      }

      const host = hostPositionRef.current as Element;

      const { width } = host.getBoundingClientRect();

      offsetPosition.current = HOST_MAX_WIDTH - width;
    };

    const setStartPointIndex = () => {
      if (dataPointStartReIndex.current !== null) {
        return;
      }

      const elements = document.querySelectorAll(pointSelector);

      dataPointStartReIndex.current = elements.length - 1;
    };

    const setStartPointPosition = () => {
      if (
        dataPointStartReIndex.current === null ||
        hostPositionRef.current === null ||
        hostPositionRef.current === undefined
      ) {
        return;
      }

      const element =
        document.querySelectorAll(pointSelector)[dataPointStartReIndex.current];

      if (element === undefined) {
        return;
      }

      const host = hostPositionRef.current as Element;

      const hostXY = host.getBoundingClientRect();

      const { x, y } = element.getBoundingClientRect();

      setStartPoint({ x: x - hostXY.x, y: y - hostXY.y + window.scrollY });
    };

    const setLabelDataPosition = () => {
      if (
        hostPositionRef.current === null ||
        hostPositionRef.current === undefined
      ) {
        return;
      }

      const host = hostPositionRef.current as Element;

      const hostXY = host.getBoundingClientRect();

      const elements = document.querySelectorAll(pointSelector);

      const element = elements[elements.length - 1] as SVGGraphicsElement;

      const { x, y } = element.getBoundingClientRect();

      setLabelPosition({ x: x - hostXY.x, y: y - hostXY.y + window.scrollY });
    };

    const computeLabelInset = () => {
      setLabelDataPosition();

      if (gameStateRef.current === null) {
        return;
      }

      setStartPointPosition();
    };

    const options = useRef<ApexCharts.ApexOptions>({
      chart: {
        id: "realtime",
        type: "line",
        events: {
          updated: computeLabelInset,
        },
        animations: {
          enabled: true,
          dynamicAnimation: {
            speed: DELAY,
          },
        },
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: true,
          type: "y",
          autoScaleYaxis: true,
        },
      },
      tooltip: {
        enabled: false,
      },
      grid: {
        show: true,
        strokeDashArray: 4,
        borderColor: "rgba(255, 255, 255, 0.1)",
        padding: {
          bottom: 15,
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: "smooth",
        width: 2,
      },
      markers: {
        size: 1,
        strokeWidth: 0,
        fillOpacity: 0,
      },
      xaxis: {
        type: "datetime",
        range: 10000,
        labels: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        axisBorder: {
          show: false,
        },
      },
      yaxis: {
        tickAmount: 6,
        opposite: true,
        labels: {
          formatter: (value: number) => {
            return value.toString();
          },
        },
      },
      legend: {
        show: false,
      },
    });

    useEffect(() => {
      if (game === null) {
        setColor("--polpick-chart-color-def");

        return;
      }

      const lastStep = data[data.length - 1];

      if (game === "up") {
        const value =
          price < lastStep.y
            ? "--polpick-chart-color-accept"
            : "--polpick-chart-color-primary";

        setColor(value);
      }

      if (game === "down") {
        const value =
          price > lastStep.y
            ? "--polpick-chart-color-primary"
            : "--polpick-chart-color-accept";

        setColor(value);
      }
    }, [data, price, game]);

    useEffect(() => {
      gameStateRef.current = game;

      if (game === null) {
        setGameIsRun(false);

        dataPointStartReIndex.current = null;

        return;
      }

      setStartPointIndex();

      setStartPointPosition();

      setGameIsRun(true);
    }, [game]);

    useEffect(() => {
      getOffset();
      setLabelDataPosition();

      const timer = setTimeout(() => {
        animationTimeRef.current = DELAY;

        setPending(false);
      }, 2000);

      return () => {
        if (timer) {
          clearTimeout(timer);
        }
      };
    }, []);

    useEffect(() => {
      if (!gameIsRun) {
        return;
      }

      showFinishTimer.current = setTimeout(() => {
        setShowFinish(true);
      }, time - 5000);

      return () => {
        if (showFinishTimer.current === null) {
          return;
        }

        setShowFinish(false);

        clearTimeout(showFinishTimer.current);
        showFinishTimer.current === null;
      };
    }, [gameIsRun, time]);

    return (
      <div
        ref={hostPositionRef}
        is-game-over={(isBlur || pending).toString()}
        style={
          {
            "--polpick-chart-animation-time": `${animationTimeRef.current}ms`,
            "--polpick-chart-color": `var(${color})`,
          } as CSSProperties
        }
        className={style.chartContainer}
      >
        <Chart options={options.current} data={data} />

        <TabletComponent
          gameIsRun={gameIsRun}
          value={difference}
          x={labelPosition.x}
          y={labelPosition.y}
        />

        <BidLabelComponent
          value={price}
          x={startPoint.x}
          y={startPoint.y}
          gameIsRun={gameIsRun}
          dividerRight={
            (time + gameEndDelay) * 0.03 - offsetPosition.current + itemOffset
          }
        />

        <PointContainerComponent
          x={startPoint.x}
          y={0}
          top={0}
          left={-itemOffset}
          isShow={gameIsRun}
        >
          <StartPointComponent />
        </PointContainerComponent>

        <PointContainerComponent
          x={
            startPoint.x + (time + gameEndDelay) * 0.03 - offsetPosition.current
          }
          y={0}
          top={0}
          left={0}
          isShow={gameIsRun && showFinish}
        >
          <EndpointComponent />
        </PointContainerComponent>

        <div className={style.masc} />
      </div>
    );
  }
);
