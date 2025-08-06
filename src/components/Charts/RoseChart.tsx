import React from "react";
import { Card } from "antd";
import { Rose } from "@ant-design/plots";

const RoseChart: React.FC = () => {
  const data = [
    { type: "Monday", value: 27 },
    { type: "Tuesday", value: 25 },
    { type: "Wednesday", value: 18 },
    { type: "Thursday", value: 15 },
    { type: "Friday", value: 10 },
    { type: "Saturday", value: 5 },
    { type: "Sunday", value: 8 },
  ];

  const config = {
    data,
    xField: "type",
    yField: "value",
    seriesField: "type",
    radius: 0.9,
    legend: {
      position: "bottom" as const,
    },
    color: [
      "#5B8FF9",
      "#5AD8A6",
      "#5D7092",
      "#F6BD16",
      "#6F5EF9",
      "#6DC8EC",
      "#945FB9",
    ],
    animation: {
      appear: {
        animation: "grow-in-x",
        duration: 2000,
      },
    },
  };

  return (
    <Card title="Weekly Activity Distribution" size="small">
      <Rose {...config} height={300} />
    </Card>
  );
};

export default RoseChart;
