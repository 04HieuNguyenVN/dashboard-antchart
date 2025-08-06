import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card } from "antd";
import { DragOutlined } from "@ant-design/icons";
import type { ChartItem } from "../../store/slices/dashboardSlice";
import styles from "./DraggableChart.module.css";

// Import all chart components
import SalesChart from "../Charts/SalesChart";
import UserGrowthChart from "../Charts/UserGrowthChart";
import CategoryChart from "../Charts/CategoryChart";
import PerformanceChart from "../Charts/PerformanceChart";
import AreaChart from "../Charts/AreaChart";
import GaugeChart from "../Charts/GaugeChart";
import ScatterChart from "../Charts/ScatterChart";
import RoseChart from "../Charts/RoseChart";
import HeatmapChart from "../Charts/HeatmapChart";
import RadarChart from "../Charts/RadarChart";
import FunnelChart from "../Charts/FunnelChart";
import WaterfallChart from "../Charts/WaterfallChart";
import TinyCharts from "../Charts/TinyCharts";

interface DraggableChartProps {
  chartItem: ChartItem;
  dragMode?: boolean;
}

const chartComponents = {
  SalesChart,
  UserGrowthChart,
  CategoryChart,
  PerformanceChart,
  AreaChart,
  GaugeChart,
  ScatterChart,
  RoseChart,
  HeatmapChart,
  RadarChart,
  FunnelChart,
  WaterfallChart,
  TinyCharts,
};

const DraggableChart: React.FC<DraggableChartProps> = ({
  chartItem,
  dragMode = false,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: chartItem.id });

  const ChartComponent =
    chartComponents[chartItem.component as keyof typeof chartComponents];

  if (!ChartComponent) {
    return (
      <Card title={chartItem.title}>
        <div>Chart component not found: {chartItem.component}</div>
      </Card>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={
        dragMode
          ? {
              transform: CSS.Transform.toString(transform),
              transition,
              opacity: isDragging ? 0.5 : 1,
            }
          : {}
      }
      className={`${styles.draggableChart} ${
        isDragging ? styles.dragging : ""
      } ${dragMode ? styles.dragMode : ""}`}
      {...(dragMode ? attributes : {})}
      {...(dragMode ? listeners : {})}
    >
      {dragMode && (
        <div className={styles.dragHandle}>
          <DragOutlined className={styles.dragIcon} />
          <span className={styles.chartTitle}>{chartItem.title}</span>
        </div>
      )}
      <div className={styles.chartContent}>
        <Card
          title={!dragMode ? chartItem.title : undefined}
          className={styles.chartCard}
        >
          <ChartComponent />
        </Card>
      </div>
    </div>
  );
};

export default DraggableChart;
