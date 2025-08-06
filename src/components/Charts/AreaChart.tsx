import React from "react";
import { Card } from "antd";
import { Area } from "@ant-design/plots";

const AreaChart: React.FC = () => {
  const data = [
    { month: "Jan", value: 3, category: "Revenue" },
    { month: "Feb", value: 4, category: "Revenue" },
    { month: "Mar", value: 3.5, category: "Revenue" },
    { month: "Apr", value: 5, category: "Revenue" },
    { month: "May", value: 4.9, category: "Revenue" },
    { month: "Jun", value: 6, category: "Revenue" },
    { month: "Jan", value: 2, category: "Profit" },
    { month: "Feb", value: 2.5, category: "Profit" },
    { month: "Mar", value: 2.2, category: "Profit" },
    { month: "Apr", value: 3.5, category: "Profit" },
    { month: "May", value: 3.8, category: "Profit" },
    { month: "Jun", value: 4.5, category: "Profit" },
  ];

  const config = {
    data,
    xField: "month",
    yField: "value",
    seriesField: "category",
    color: ["#1890ff", "#52c41a"],
    smooth: true,
    animation: {
      appear: {
        animation: "wave-in",
        duration: 2000,
      },
    },
    yAxis: {
      label: {
        formatter: (v: string) => `${v}M`,
      },
    },
    legend: {
      position: "top" as const,
    },
  };

  return (
    <Card title="Revenue vs Profit" size="small">
      <Area {...config} height={300} />
    </Card>
  );
};

export default AreaChart;
