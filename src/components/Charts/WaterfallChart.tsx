import React from "react";
import { Card } from "antd";
import { Waterfall } from "@ant-design/plots";

const WaterfallChart: React.FC = () => {
  const data = [
    { type: "Starting Balance", value: 100000, category: "start" },
    { type: "Product Sales", value: 50000, category: "increase" },
    { type: "Service Revenue", value: 30000, category: "increase" },
    { type: "Operating Costs", value: -25000, category: "decrease" },
    { type: "Marketing Spend", value: -15000, category: "decrease" },
    { type: "Tax", value: -8000, category: "decrease" },
    { type: "Final Balance", value: 132000, category: "total" },
  ];

  const config = {
    data,
    xField: "type",
    yField: "value",
    meta: {
      type: {
        alias: "Category",
      },
      value: {
        alias: "Amount ($)",
        formatter: (v: number) => `$${v.toLocaleString()}`,
      },
    },
    waterfallStyle: {
      fillOpacity: 0.85,
    },
    label: {
      style: {
        fontSize: 12,
        fontWeight: "bold",
      },
      layout: [{ type: "limit-in-shape" }],
    },
    color: ({ category }: { category: string }) => {
      if (category === "increase") return "#52c41a";
      if (category === "decrease") return "#ff4d4f";
      if (category === "total") return "#1890ff";
      return "#722ed1";
    },
    animation: {
      appear: {
        animation: "grow-in-y",
        duration: 1500,
      },
    },
  };

  return (
    <Card title="Cash Flow Analysis" size="small">
      <Waterfall {...config} height={300} />
    </Card>
  );
};

export default WaterfallChart;
