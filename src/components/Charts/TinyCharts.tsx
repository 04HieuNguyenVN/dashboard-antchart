import React from "react";
import { Card } from "antd";
import { Area, Column, Line } from "@ant-design/plots";
import styles from "./TinyCharts.module.css";

const TinyCharts: React.FC = () => {
  const areaData = [
    264, 417, 438, 887, 309, 397, 550, 575, 563, 430, 525, 592, 492, 467, 513,
    546, 983, 340, 539, 243, 226, 192,
  ];
  const columnData = [
    274, 337, 81, 497, 666, 219, 269, 206, 146, 318, 108, 89, 418, 635, 776,
    467, 802, 207, 686, 430, 651, 246,
  ];
  const lineData = [
    7, 25, 18, 56, 80, 182, 48, 28, 15, 30, 52, 67, 94, 35, 87, 90, 12, 67, 89,
    45, 23, 67,
  ];

  const areaConfig = {
    height: 60,
    autoFit: true,
    data: areaData.map((value, index) => ({ index, value })),
    xField: "index",
    yField: "value",
    smooth: true,
    color: "#52c41a",
    areaStyle: {
      fill: "l(270) 0:#ffffff 0.5:#52c41a 1:#52c41a",
    },
  };

  const columnConfig = {
    height: 60,
    autoFit: true,
    data: columnData.map((value, index) => ({ index, value })),
    xField: "index",
    yField: "value",
    color: "#1890ff",
  };

  const lineConfig = {
    height: 60,
    autoFit: true,
    data: lineData.map((value, index) => ({ index, value })),
    xField: "index",
    yField: "value",
    smooth: true,
    color: "#722ed1",
    point: {
      size: 2,
    },
  };

  return (
    <Card title="Quick Analytics" size="small">
      <div className={styles.container}>
        <div className={styles.chartItem}>
          <h4>Revenue Trend</h4>
          <Area {...areaConfig} />
        </div>
        <div className={styles.chartItem}>
          <h4>Daily Orders</h4>
          <Column {...columnConfig} />
        </div>
        <div className={styles.chartItem}>
          <h4>User Activity</h4>
          <Line {...lineConfig} />
        </div>
      </div>
    </Card>
  );
};

export default TinyCharts;
