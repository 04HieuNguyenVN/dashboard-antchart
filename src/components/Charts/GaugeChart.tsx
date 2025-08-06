import React from "react";
import { Gauge } from "@ant-design/plots";

const GaugeChart: React.FC = () => {
  const config = {
    percent: 0.75,
    range: {
      color: "#30BF78",
    },
    indicator: {
      pointer: {
        style: {
          stroke: "#D0D0D0",
        },
      },
      pin: {
        style: {
          stroke: "#D0D0D0",
        },
      },
    },
    statistic: {
      title: {
        formatter: ({ percent }: { percent: number }) =>
          `${(percent * 100).toFixed(0)}%`,
        style: {
          fontSize: "20px",
          fontWeight: "bold",
          color: "#30BF78",
        },
      },
      content: {
        style: {
          fontSize: "14px",
          color: "#666",
        },
        formatter: () => "Performance Score",
      },
    },
  };

  return <Gauge {...config} height={300} />;
};

export default GaugeChart;
