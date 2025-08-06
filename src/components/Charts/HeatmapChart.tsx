import React from "react";
import { Card } from "antd";
import { Heatmap } from "@ant-design/plots";

const HeatmapChart: React.FC = () => {
  const data = [
    { month: "Jan", day: "Mon", value: 3 },
    { month: "Jan", day: "Tue", value: 7 },
    { month: "Jan", day: "Wed", value: 2 },
    { month: "Jan", day: "Thu", value: 9 },
    { month: "Jan", day: "Fri", value: 6 },
    { month: "Jan", day: "Sat", value: 4 },
    { month: "Jan", day: "Sun", value: 1 },
    { month: "Feb", day: "Mon", value: 8 },
    { month: "Feb", day: "Tue", value: 5 },
    { month: "Feb", day: "Wed", value: 11 },
    { month: "Feb", day: "Thu", value: 4 },
    { month: "Feb", day: "Fri", value: 7 },
    { month: "Feb", day: "Sat", value: 2 },
    { month: "Feb", day: "Sun", value: 3 },
    { month: "Mar", day: "Mon", value: 6 },
    { month: "Mar", day: "Tue", value: 9 },
    { month: "Mar", day: "Wed", value: 5 },
    { month: "Mar", day: "Thu", value: 12 },
    { month: "Mar", day: "Fri", value: 8 },
    { month: "Mar", day: "Sat", value: 3 },
    { month: "Mar", day: "Sun", value: 2 },
    { month: "Apr", day: "Mon", value: 10 },
    { month: "Apr", day: "Tue", value: 7 },
    { month: "Apr", day: "Wed", value: 8 },
    { month: "Apr", day: "Thu", value: 5 },
    { month: "Apr", day: "Fri", value: 13 },
    { month: "Apr", day: "Sat", value: 6 },
    { month: "Apr", day: "Sun", value: 4 },
  ];

  const config = {
    data,
    xField: "month",
    yField: "day",
    colorField: "value",
    color: ["#174c83", "#2e6db7", "#4e90d9", "#85b3e1", "#b9d3f0"],
    meta: {
      month: {
        type: "cat" as const,
      },
      day: {
        type: "cat" as const,
      },
    },
    heatmapStyle: {
      stroke: "#fff",
      strokeWidth: 2,
    },
    label: {
      style: {
        fill: "#fff",
        fontSize: 12,
        fontWeight: "bold",
      },
    },
    animation: {
      appear: {
        animation: "fade-in",
        duration: 1500,
      },
    },
  };

  return (
    <Card title="Activity Heatmap" size="small">
      <Heatmap {...config} height={250} />
    </Card>
  );
};

export default HeatmapChart;
