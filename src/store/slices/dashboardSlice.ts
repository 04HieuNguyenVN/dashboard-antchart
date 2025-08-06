import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface ChartData {
  id: string;
  name: string;
  value: number;
  category?: string;
  date?: string;
}

export interface ChartItem {
  id: string;
  component: string;
  title: string;
  size: "small" | "medium" | "large";
}

export interface DashboardMetrics {
  totalRevenue: number;
  totalUsers: number;
  growthRate: number;
  activeUsers: number;
}

interface DashboardState {
  metrics: DashboardMetrics;
  chartData: {
    salesData: ChartData[];
    userGrowthData: ChartData[];
    categoryData: ChartData[];
    performanceData: ChartData[];
  };
  chartLayout: ChartItem[];
  loading: boolean;
  selectedDateRange: [string, string];
}

const generateSampleData = (): DashboardState["chartData"] => {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return {
    salesData: months.map((month, index) => ({
      id: `sales-${index}`,
      name: month,
      value: Math.floor(Math.random() * 100000) + 50000,
      date: `2024-${(index + 1).toString().padStart(2, "0")}-01`,
    })),
    userGrowthData: months.map((month, index) => ({
      id: `users-${index}`,
      name: month,
      value: Math.floor(Math.random() * 5000) + 1000,
      date: `2024-${(index + 1).toString().padStart(2, "0")}-01`,
    })),
    categoryData: [
      { id: "desktop", name: "Desktop", value: 45, category: "platform" },
      { id: "mobile", name: "Mobile", value: 35, category: "platform" },
      { id: "tablet", name: "Tablet", value: 20, category: "platform" },
    ],
    performanceData: [
      { id: "cpu", name: "CPU Usage", value: 65, category: "system" },
      { id: "memory", name: "Memory Usage", value: 78, category: "system" },
      { id: "disk", name: "Disk Usage", value: 45, category: "system" },
      { id: "network", name: "Network Usage", value: 32, category: "system" },
    ],
  };
};

const initialState: DashboardState = {
  metrics: {
    totalRevenue: 2547890,
    totalUsers: 15847,
    growthRate: 12.5,
    activeUsers: 8924,
  },
  chartData: generateSampleData(),
  chartLayout: [
    {
      id: "sales-chart",
      component: "SalesChart",
      title: "Sales Trend",
      size: "large",
    },
    {
      id: "user-growth-chart",
      component: "UserGrowthChart",
      title: "User Growth",
      size: "large",
    },
    {
      id: "category-chart",
      component: "CategoryChart",
      title: "Platform Distribution",
      size: "medium",
    },
    {
      id: "gauge-chart",
      component: "GaugeChart",
      title: "Performance Score",
      size: "medium",
    },
    {
      id: "performance-chart",
      component: "PerformanceChart",
      title: "System Performance",
      size: "medium",
    },
    {
      id: "area-chart",
      component: "AreaChart",
      title: "Revenue vs Profit",
      size: "large",
    },
    {
      id: "scatter-chart",
      component: "ScatterChart",
      title: "Correlation Analysis",
      size: "large",
    },
    {
      id: "rose-chart",
      component: "RoseChart",
      title: "Weekly Activity",
      size: "medium",
    },
    {
      id: "heatmap-chart",
      component: "HeatmapChart",
      title: "Activity Heatmap",
      size: "medium",
    },
    {
      id: "radar-chart",
      component: "RadarChart",
      title: "Team Performance",
      size: "medium",
    },
    {
      id: "funnel-chart",
      component: "FunnelChart",
      title: "Sales Funnel",
      size: "large",
    },
    {
      id: "waterfall-chart",
      component: "WaterfallChart",
      title: "Cash Flow",
      size: "large",
    },
    {
      id: "tiny-charts",
      component: "TinyCharts",
      title: "Quick Analytics",
      size: "small",
    },
  ],
  loading: false,
  selectedDateRange: ["2024-01-01", "2024-12-31"],
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    updateMetrics: (
      state,
      action: PayloadAction<Partial<DashboardMetrics>>
    ) => {
      state.metrics = { ...state.metrics, ...action.payload };
    },
    setDateRange: (state, action: PayloadAction<[string, string]>) => {
      state.selectedDateRange = action.payload;
    },
    refreshData: (state) => {
      state.chartData = generateSampleData();
    },
    reorderCharts: (
      state,
      action: PayloadAction<{ activeId: string; overId: string }>
    ) => {
      const { activeId, overId } = action.payload;
      const oldIndex = state.chartLayout.findIndex(
        (item) => item.id === activeId
      );
      const newIndex = state.chartLayout.findIndex(
        (item) => item.id === overId
      );

      if (oldIndex !== -1 && newIndex !== -1) {
        const newLayout = [...state.chartLayout];
        const [movedItem] = newLayout.splice(oldIndex, 1);
        newLayout.splice(newIndex, 0, movedItem);
        state.chartLayout = newLayout;
      }
    },
  },
});

export const {
  setLoading,
  updateMetrics,
  setDateRange,
  refreshData,
  reorderCharts,
} = dashboardSlice.actions;
export default dashboardSlice.reducer;
