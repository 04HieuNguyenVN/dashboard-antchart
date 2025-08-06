import React from "react";

import { Column } from "@ant-design/plots";
import { useAppSelector } from "../../store/hooks";

const UserGrowthChart: React.FC = () => {
  const userGrowthData = useAppSelector(
    (state) => state.dashboard.chartData.userGrowthData
  );

  const config = {
    data: userGrowthData,
    xField: "name",
    yField: "value",
    columnStyle: {
      radius: [4, 4, 0, 0],
    },
    color: "#52c41a",
    animation: {
      appear: {
        animation: "grow-in-y",
        duration: 1500,
      },
    },
    tooltip: {
      formatter: (datum: { value: number }) => ({
        name: "New Users",
        value: datum.value.toLocaleString(),
      }),
    },
    yAxis: {
      label: {
        formatter: (v: string) => `${(Number(v) / 1000).toFixed(0)}K`,
      },
    },
    meta: {
      value: {
        alias: "New Users",
      },
    },
  };

  return <Column {...config} height={300} />;
};

export default UserGrowthChart;
