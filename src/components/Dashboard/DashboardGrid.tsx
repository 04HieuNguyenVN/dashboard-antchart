import React from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Row, Col } from "antd";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { reorderCharts } from "../../store/slices/dashboardSlice";
import DraggableChart from "./DraggableChart";
import type { ChartItem } from "../../store/slices/dashboardSlice";
import styles from "./DashboardGrid.module.css";

interface DashboardGridProps {
  dragMode?: boolean;
}

const DashboardGrid: React.FC<DashboardGridProps> = ({ dragMode = false }) => {
  const dispatch = useAppDispatch();
  const chartLayout = useAppSelector((state) => state.dashboard.chartLayout);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      dispatch(
        reorderCharts({
          activeId: active.id as string,
          overId: over.id as string,
        })
      );
    }
  };

  const getColSpan = (size: string) => {
    switch (size) {
      case "small":
        return { xs: 24, md: 12, lg: 6 };
      case "medium":
        return { xs: 24, md: 12, lg: 8 };
      case "large":
        return { xs: 24, lg: 12 };
      default:
        return { xs: 24, lg: 12 };
    }
  };

  const groupChartsByRows = (charts: ChartItem[]) => {
    const rows: ChartItem[][] = [];
    let currentRow: ChartItem[] = [];
    let currentRowSpan = 0;

    charts.forEach((chart) => {
      const colSpan = getColSpan(chart.size);
      const lgSpan = colSpan.lg || 24;

      if (currentRowSpan + lgSpan > 24) {
        if (currentRow.length > 0) {
          rows.push([...currentRow]);
        }
        currentRow = [chart];
        currentRowSpan = lgSpan;
      } else {
        currentRow.push(chart);
        currentRowSpan += lgSpan;
      }
    });

    if (currentRow.length > 0) {
      rows.push(currentRow);
    }

    return rows;
  };

  const chartRows = groupChartsByRows(chartLayout);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={chartLayout.map((item) => item.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className={styles.dashboardGrid}>
          {chartRows.map((row, rowIndex) => (
            <Row key={rowIndex} gutter={[16, 16]} className={styles.chartRow}>
              {row.map((chartItem) => (
                <Col key={chartItem.id} {...getColSpan(chartItem.size)}>
                  <DraggableChart chartItem={chartItem} dragMode={dragMode} />
                </Col>
              ))}
            </Row>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
};

export default DashboardGrid;
