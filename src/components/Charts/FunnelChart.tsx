import React from "react";
import { Card } from "antd";
import { Funnel } from "@ant-design/plots";

const FunnelChart: React.FC = () => {
  const data = [
    { stage: "Visitors", value: 10000, color: "#5B8FF9" },
    { stage: "Leads", value: 6000, color: "#5AD8A6" },
    { stage: "Prospects", value: 3000, color: "#5D7092" },
    { stage: "Customers", value: 1500, color: "#F6BD16" },
    { stage: "Loyal Customers", value: 800, color: "#E86452" },
  ];

  const config = {
    data,
    xField: "stage",
    yField: "value",
    colorField: "color",
    legend: false,
    label: {
      formatter: (datum: { value: number }) =>
        `${datum.value.toLocaleString()}`,
      style: {
        fill: "#fff",
        fontSize: 14,
        fontWeight: "bold",
      },
    },
    tooltip: {
      formatter: (datum: { stage: string; value: number }) => ({
        name: datum.stage,
        value: datum.value.toLocaleString(),
      }),
    },
    animation: {
      appear: {
        animation: "grow-in-x",
        duration: 2000,
      },
    },
  };

  return (
    <Card title="Sales Funnel" size="small">
      <Funnel {...config} height={300} />
    </Card>
  );
};

export default FunnelChart;
