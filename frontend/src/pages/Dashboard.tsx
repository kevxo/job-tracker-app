import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchApplications } from "../store/applicationsSlice";
import StatusBadge from "../components/StatusBadge";
import {
  APPLICATION_STATUSES,
  STATUS_LABELS,
  type ApplicationStatus,
} from "../types/application";

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((s) => s.applications);

  useEffect(() => {
    dispatch(fetchApplications());
  }, [dispatch]);

  const statusCounts = APPLICATION_STATUSES.reduce(
    (acc, status) => {
      acc[status] = items.filter((app) => app.status === status).length;
      return acc;
    },
    {} as Record<ApplicationStatus, number>,
  );

  const recentApps = [...items]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-600">
            Overview of your job applications
          </p>
        </div>
        <Link
          to="/applications/new"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
        >
          + New Application
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {APPLICATION_STATUSES.map((status) => (
          <div
            key={status}
            className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
          >
            <StatusBadge status={status} />
            <p className="mt-3 text-2xl font-bold text-gray-900">
              {statusCounts[status]}
            </p>
            <p className="text-xs text-gray-500">{STATUS_LABELS[status]}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Applications
          </h2>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
          </div>
        ) : recentApps.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-gray-500">No applications yet.</p>
            <Link
              to="/applications/new"
              className="mt-2 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-500"
            >
              Add your first application
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {recentApps.map((app) => (
              <li key={app.id}>
                <Link
                  to={`/applications/${app.id}`}
                  className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-gray-50"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900">
                      {app.role}
                    </p>
                    <p className="text-sm text-gray-500">{app.company}</p>
                  </div>
                  <div className="ml-4 flex items-center gap-3">
                    <StatusBadge status={app.status} />
                    <span className="text-xs text-gray-400">
                      {new Date(app.date_applied).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {items.length > 5 && (
          <div className="border-t border-gray-200 px-6 py-3">
            <Link
              to="/applications"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
            >
              View all {items.length} applications →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
