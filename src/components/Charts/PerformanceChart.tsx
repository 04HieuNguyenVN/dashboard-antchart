import React from "react";
import { Progress, Space, Typography } from "antd";
import { useAppSelector } from "../../store/hooks";
import styles from "./PerformanceChart.module.css";

const { Text } = Typography;

const PerformanceChart: React.FC = () => {
  const performanceData = useAppSelector(
    (state) => state.dashboard.chartData.performanceData
  );

  const getStatusColor = (value: number): string => {
    if (value >= 80) return "#ff4d4f";
    if (value >= 60) return "#faad14";
    return "#52c41a";
  };

  return (
    <Space
      direction="vertical"
      className={styles.performanceContainer}
      size="large"
    >
      {performanceData.map((item) => (
        <div key={item.id}>
          <div className={styles.performanceItem}>
            <Text strong>{item.name}</Text>
            <Text style={{ color: getStatusColor(item.value) }}>
              {item.value}%
            </Text>
          </div>
          <Progress
            percent={item.value}
            showInfo={false}
            strokeColor={getStatusColor(item.value)}
            trailColor="#f0f0f0"
            size="small"
            strokeLinecap="round"
          />
        </div>
      ))}
    </Space>
  );
};

export default PerformanceChart;
