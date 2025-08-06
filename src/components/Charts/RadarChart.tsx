import React from "react";
import { Card } from "antd";
import { Radar } from "@ant-design/plots";

const RadarChart: React.FC = () => {
  const data = [
    { name: "Design", value: 4 },
    { name: "Development", value: 3 },
    { name: "Marketing", value: 5 },
    { name: "Sales", value: 4 },
    { name: "Support", value: 3 },
    { name: "Management", value: 4 },
  ];

  const config = {
    data,
    xField: "name",
    yField: "value",
    meta: {
      value: {
        alias: "Score",
        min: 0,
        max: 5,
      },
    },
    xAxis: {
      line: null,
      tickLine: null,
      grid: {
        line: {
          style: {
            lineDash: null,
          },
        },
      },
    },
    yAxis: {
      line: null,
      tickLine: null,
      grid: {
        line: {
          type: "line" as const,
          style: {
            lineDash: null,
          },
        },
      },
    },
    point: {
      size: 3,
    },
    area: {
      style: {
        fillOpacity: 0.3,
      },
    },
    animation: {
      appear: {
        animation: "zoom-in",
        duration: 1500,
      },
    },
  };

  return (
    <Card title="Team Performance Radar" size="small">
      <Radar {...config} height={300} />
    </Card>
  );
};

export default RadarChart;
