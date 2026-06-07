import { useEffect } from "react";
import { DndContext, type DragEndEvent, closestCenter } from "@dnd-kit/core";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  fetchApplications,
  updateApplication,
} from "../store/applicationsSlice";
import KanbanColumn from "../components/KanbanColumn";
import {
  APPLICATION_STATUSES,
  STATUS_LABELS,
  type ApplicationStatus,
} from "../types/application";

const COLUMN_COLORS: Record<ApplicationStatus, string> = {
  applied: "border-t-blue-500",
  phone_screen: "border-t-yellow-500",
  interview: "border-t-purple-500",
  offer: "border-t-green-500",
  rejected: "border-t-red-500",
};

export default function KanbanBoard() {
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((s) => s.applications);

  useEffect(() => {
    dispatch(fetchApplications(undefined));
  }, [dispatch]);

  const columns = APPLICATION_STATUSES.map((status) => ({
    status,
    label: STATUS_LABELS[status],
    apps: items.filter((app) => app.status === status),
  }));

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over) return;

    const applicationId = active.id as number;
    const newStatus = over.id as ApplicationStatus;

    const application = items.find((app) => app.id === applicationId);

    if (!application || application.status === newStatus) return;

    dispatch(
      updateApplication({
        id: applicationId,
        data: { ...application, status: newStatus },
      }),
    );
  }

  if (loading && items.length === 0) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kanban Board</h1>
          <p className="mt-1 text-sm text-gray-600">
            Drag cards to update application status
          </p>
        </div>

        <div className="grid auto-cols-[minmax(240px,1fr)] grid-flow-col gap-4 overflow-x-auto pb-4">
          {columns.map(({ status, label, apps }) => (
            <KanbanColumn
              key={status}
              status={status}
              label={label}
              apps={apps}
              colorClass={COLUMN_COLORS[status]}
            />
          ))}
        </div>
      </div>
    </DndContext>
  );
}
