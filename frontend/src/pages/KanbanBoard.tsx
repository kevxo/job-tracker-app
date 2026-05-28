import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchApplications } from "../store/applicationsSlice";
import ApplicationCard from "../components/ApplicationCard";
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
    dispatch(fetchApplications());
  }, [dispatch]);

  const columns = APPLICATION_STATUSES.map((status) => ({
    status,
    label: STATUS_LABELS[status],
    apps: items.filter((app) => app.status === status),
  }));

  if (loading && items.length === 0) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Kanban Board</h1>
        <p className="mt-1 text-sm text-gray-600">
          Drag and drop coming in Phase 5
        </p>
      </div>

      <div className="grid auto-cols-[minmax(240px,1fr)] grid-flow-col gap-4 overflow-x-auto pb-4">
        {columns.map(({ status, label, apps }) => (
          <div
            key={status}
            className={`rounded-lg border border-t-4 border-gray-200 bg-gray-50 ${COLUMN_COLORS[status]}`}
          >
            <div className="flex items-center justify-between px-4 py-3">
              <h3 className="text-sm font-semibold text-gray-900">{label}</h3>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gray-200 px-1.5 text-xs font-medium text-gray-700">
                {apps.length}
              </span>
            </div>

            <div className="space-y-3 px-3 pb-3">
              {apps.length === 0 ? (
                <p className="py-8 text-center text-xs text-gray-400">
                  No applications
                </p>
              ) : (
                apps.map((app) => (
                  <ApplicationCard key={app.id} application={app} />
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
