import React, { useState } from "react";
import { Layout, Button, Space, DatePicker, Typography, Switch } from "antd";
import { ReloadOutlined, DownloadOutlined } from "@ant-design/icons";
import { useAppDispatch } from "../../store/hooks";
import { refreshData } from "../../store/slices/dashboardSlice";
import MetricsCard from "./MetricsCard";
import DashboardGrid from "./DashboardGrid";
import styles from "./Dashboard.module.css";

const { Header, Content } = Layout;
const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const [dragMode, setDragMode] = useState(false);

  const handleRefresh = () => {
    dispatch(refreshData());
  };

  const handleExport = () => {
    // Implement export functionality
    console.log("Export dashboard data");
  };

  const handleDragModeToggle = (checked: boolean) => {
    setDragMode(checked);
  };

  return (
    <Layout style={{ width: "100vw", minHeight: "100vh" }}>
      <Header className={styles.header} style={{ width: "100%" }}>
        <div className={styles.headerContent}>
          <Title level={2} className={styles.title}>
            Analytics Dashboard
          </Title>
          <Space>
            <div className={styles.dragModeToggle}>
              <Text>Drag Mode:</Text>
              <Switch
                checked={dragMode}
                onChange={handleDragModeToggle}
                checkedChildren="ON"
                unCheckedChildren="OFF"
              />
            </div>
            <RangePicker />
            <Button icon={<ReloadOutlined />} onClick={handleRefresh}>
              Refresh
            </Button>
            <Button
              type="primary"
              icon={<DownloadOutlined />}
              onClick={handleExport}
            >
              Export
            </Button>
          </Space>
        </div>
      </Header>

      <Content className={styles.content} style={{ width: "100%" }}>
        <Space
          direction="vertical"
          size="large"
          className={styles.spaceContainer}
          style={{ width: "100%" }}
        >
          {/* Metrics Cards */}
          <MetricsCard />

          {/* Draggable Charts Grid */}
          <DashboardGrid dragMode={dragMode} />
        </Space>
      </Content>
    </Layout>
  );
};

export default Dashboard;
