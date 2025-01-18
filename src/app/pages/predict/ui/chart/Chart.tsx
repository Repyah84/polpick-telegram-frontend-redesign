import {
  CSSProperties,
  DetailedHTMLProps,
  HTMLAttributes,
  memo,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { StartPointComponent } from "./ui/start-point/StartPoint";
import { EndpointComponent } from "./ui/end-point/EndPoint";
import { PolPickChartDataPoint } from "./types/data";
import { PointContainerComponent } from "./ui/point-container/PointContainer";
import { TabletComponent } from "./ui/tablet/Tablet";
import { BidLabelComponent } from "./ui/bid-label/BidLabel";
import { GameActionTime } from "../../../../types/game-type";
import { calculatePercentageDifference } from "../../../../utils/calculate-percentage-difference";

import ApexCharts from "apexcharts";

import style from "./Chart.module.scss";

interface Position {
  x: number;
  y: number;
}

interface ChartData
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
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

const Chart = memo(({ options, data, className, ...props }: ChartData) => {
  const chartContainer = useRef<HTMLDivElement | null>(null);
  const chart = useRef<ApexCharts | null>(null);

  useEffect(() => {
    if (chartContainer.current === null) {
      return;
    }

    if (chart.current === null) {
      chart.current = new ApexCharts(chartContainer.current, options);

      chart.current.render();
    }

    return () => {
      if (chart.current !== null) {
        chart.current.destroy();

        chart.current = null;
      }
    };
  }, [options]);

  useEffect(() => {
    if (chart.current !== null) {
      chart.current.updateSeries([{ data }]);
    }
  }, [data]);

  return <div ref={chartContainer} className={className} {...props}></div>;
});

export const ChartComponent = memo(
  ({ time, game, data, price, isBlur, gameEndDelay = 0 }: Props) => {
    const pointSelector = ".apexcharts-series-markers";
    const itemOffset = 6;

    const hostPositionRef = useRef<HTMLDivElement | null>(null);
    const dataPointStartReIndex = useRef<null | number>(null);
    const gameStateRef = useRef<GameActionTime>(game);
    const animationTimeRef = useRef<number>(0);
    const showFinishTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const offsetPosition = useRef<number>(0);

    const [pending, setPending] = useState(true);
    const [showFinish, setShowFinish] = useState(false);
    const [gameIsRun, setGameIsRun] = useState(false);
    const [labelPosition, setLabelPosition] = useState<Position>({
      x: 0,
      y: 0,
    });
    const [startPoint, setStartPoint] = useState<Position>({
      x: 0,
      y: 0,
    });

    const color = useMemo(() => {
      const lastStep = data[data.length - 1];

      if (game === "up") {
        return price < lastStep.y
          ? "--polpick-chart-color-accept"
          : "--polpick-chart-color-primary";
      }

      if (game === "down") {
        return price > lastStep.y
          ? "--polpick-chart-color-primary"
          : "--polpick-chart-color-accept";
      }

      return "--polpick-chart-color-def";
    }, [data, price, game]);

    const difference = calculatePercentageDifference(
      price,
      data[data.length - 1].y
    );

    const getOffset = () => {
      if (hostPositionRef.current === null) {
        return;
      }

      const host = hostPositionRef.current;

      const { width } = host.getBoundingClientRect();

      offsetPosition.current = HOST_MAX_WIDTH - width;
    };

    const setStartPointIndex = () => {
      if (dataPointStartReIndex.current !== null) {
        return;
      }

      const elements = document.querySelectorAll(pointSelector);

      if (!elements) {
        console.error("pointSelector is undefine");

        return;
      }

      dataPointStartReIndex.current = elements.length - 1;
    };

    const setStartPointPosition = () => {
      if (
        dataPointStartReIndex.current === null ||
        hostPositionRef.current === null
      ) {
        return;
      }

      const element =
        document.querySelectorAll(pointSelector)[dataPointStartReIndex.current];

      if (element === undefined) {
        console.error("element is undefine");

        return;
      }

      const host = hostPositionRef.current;

      const hostXY = host.getBoundingClientRect();

      const { x, y } = element.getBoundingClientRect();

      setStartPoint({ x: x - hostXY.x, y: y - hostXY.y + window.scrollY });
    };

    const setLabelDataPosition = () => {
      if (hostPositionRef.current === null) {
        return;
      }

      const host = hostPositionRef.current;

      const hostXY = host.getBoundingClientRect();

      const elements =
        document.querySelectorAll<SVGGraphicsElement>(pointSelector);

      if (!elements) {
        console.error("pointSelector is undefine");

        return;
      }

      const element = elements[elements.length - 1];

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
      series: [
        {
          data,
        },
      ],
      chart: {
        id: "realtime",
        type: "line",
        height: "100%",
        events: {
          updated: computeLabelInset,
        },
        animations: {
          enabled: true,
          easing: "linear",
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
        if (showFinishTimer.current !== null) {
          setShowFinish(false);

          clearTimeout(showFinishTimer.current);

          showFinishTimer.current = null;
        }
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
      </div>
    );
  }
);
