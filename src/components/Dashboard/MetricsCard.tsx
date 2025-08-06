import React from "react";
import { Row, Col, Card, Statistic } from "antd";
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  UserOutlined,
  DollarOutlined,
} from "@ant-design/icons";
import { useAppSelector } from "../../store/hooks";

const MetricsCard: React.FC = () => {
  const metrics = useAppSelector((state) => state.dashboard.metrics);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  const metricsConfig = [
    {
      title: "Total Revenue",
      value: metrics.totalRevenue,
      prefix: <DollarOutlined />,
      suffix: "",
      valueStyle: { color: "#3f8600" },
      precision: 0,
    },
    {
      title: "Total Users",
      value: metrics.totalUsers,
      prefix: <UserOutlined />,
      suffix: "",
      valueStyle: { color: "#1890ff" },
      precision: 0,
    },
    {
      title: "Growth Rate",
      value: metrics.growthRate,
      prefix:
        metrics.growthRate > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />,
      suffix: "%",
      valueStyle: { color: metrics.growthRate > 0 ? "#3f8600" : "#cf1322" },
      precision: 1,
    },
    {
      title: "Active Users",
      value: metrics.activeUsers,
      prefix: <UserOutlined />,
      suffix: "",
      valueStyle: { color: "#722ed1" },
      precision: 0,
    },
  ];

  return (
    <Row gutter={[16, 16]}>
      {metricsConfig.map((metric, index) => (
        <Col xs={24} sm={12} md={6} key={index}>
          <Card>
            <Statistic
              title={metric.title}
              value={metric.value}
              precision={metric.precision}
              valueStyle={metric.valueStyle}
              prefix={metric.prefix}
              suffix={metric.suffix}
              formatter={(value) =>
                metric.precision === 0
                  ? formatNumber(Number(value))
                  : value?.toString()
              }
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default MetricsCard;
