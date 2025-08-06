import React from "react";
import { Line } from "@ant-design/plots";
import { useAppSelector } from "../../store/hooks";

const SalesChart: React.FC = () => {
  const salesData = useAppSelector(
    (state) => state.dashboard.chartData.salesData
  );

  const config = {
    data: salesData,
    xField: "name",
    yField: "value",
    smooth: true,
    animation: {
      appear: {
        animation: "path-in",
        duration: 2000,
      },
    },
    point: {
      size: 5,
      shape: "diamond",
      style: {
        fill: "white",
        stroke: "#1890ff",
        lineWidth: 2,
      },
    },
    tooltip: {
      formatter: (datum: { value: number }) => ({
        name: "Sales",
        value: `$${datum.value.toLocaleString()}`,
      }),
    },
    yAxis: {
      label: {
        formatter: (v: string) => `$${(Number(v) / 1000).toFixed(0)}K`,
      },
    },
  };

  return <Line {...config} height={300} />;
};

export default SalesChart;
