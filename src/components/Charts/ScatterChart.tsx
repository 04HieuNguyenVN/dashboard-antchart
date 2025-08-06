import React from "react";
import { Card } from "antd";
import { Scatter } from "@ant-design/plots";

const ScatterChart: React.FC = () => {
  const data = [
    { x: 10, y: 20, category: "A" },
    { x: 15, y: 25, category: "A" },
    { x: 20, y: 30, category: "A" },
    { x: 25, y: 35, category: "A" },
    { x: 30, y: 40, category: "A" },
    { x: 12, y: 15, category: "B" },
    { x: 18, y: 22, category: "B" },
    { x: 24, y: 28, category: "B" },
    { x: 28, y: 32, category: "B" },
    { x: 32, y: 38, category: "B" },
    { x: 8, y: 18, category: "C" },
    { x: 16, y: 26, category: "C" },
    { x: 22, y: 31, category: "C" },
    { x: 26, y: 36, category: "C" },
    { x: 35, y: 42, category: "C" },
  ];

  const config = {
    data,
    xField: "x",
    yField: "y",
    colorField: "category",
    size: 6,
    shape: "circle",
    color: ["#1890ff", "#52c41a", "#faad14"],
    pointStyle: {
      fillOpacity: 0.8,
      stroke: "#bbb",
    },
    animation: {
      appear: {
        animation: "zoom-in",
        duration: 1500,
      },
    },
    tooltip: {
      formatter: (datum: { x: number; y: number; category: string }) => ({
        name: `Category ${datum.category}`,
        value: `(${datum.x}, ${datum.y})`,
      }),
    },
    legend: {
      position: "top" as const,
    },
  };

  return (
    <Card title="Correlation Analysis" size="small">
      <Scatter {...config} height={300} />
    </Card>
  );
};

export default ScatterChart;
