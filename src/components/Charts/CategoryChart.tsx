import React from "react";
import { Pie } from "@ant-design/plots";
import { useAppSelector } from "../../store/hooks";

const CategoryChart: React.FC = () => {
  const categoryData = useAppSelector(
    (state) => state.dashboard.chartData.categoryData
  );

  const config = {
    data: categoryData,
    angleField: "value",
    colorField: "name",
    radius: 0.8,
    innerRadius: 0.6,
    label: {
      type: "inner",
      offset: "-30%",
      content: ({ percent }: { percent: number }) =>
        `${(percent * 100).toFixed(0)}%`,
      style: {
        fontSize: 14,
        textAlign: "center" as const,
      },
    },
    interactions: [{ type: "element-active" }],
    color: ["#1890ff", "#52c41a", "#faad14"],
    animation: {
      appear: {
        animation: "grow-in-x",
        duration: 2000,
      },
    },
    legend: {
      position: "bottom" as const,
    },
  };

  return <Pie {...config} height={300} />;
};

export default CategoryChart;
