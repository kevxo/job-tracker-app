import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
);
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
    dispatch(fetchApplications(undefined));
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

  const totalApplications = items.length;

  const responseRate =
    totalApplications === 0
      ? 0
      : Math.round(
          (items.filter((app) => app.status !== "applied").length /
            totalApplications) *
            100,
        );

  const interviewRate =
    totalApplications === 0
      ? 0
      : Math.round(
          (items.filter(
            (app) => app.status === "interview" || app.status === "offer",
          ).length /
            totalApplications) *
            100,
        );

  const offersCount = items.filter((app) => app.status === "offer").length;

  const applicationsByMonth = items.reduce(
    (acc, app) => {
      const month = new Date(app.date_applied).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  const lineChartData = Object.entries(applicationsByMonth)
    .map(([month, count]) => ({ month, count }))
    .sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime());

  const pieChartData = APPLICATION_STATUSES.filter(
    (status) => statusCounts[status] > 0,
  ).map((status) => ({
    name: STATUS_LABELS[status],
    value: statusCounts[status],
  }));

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 data-testid="dashboard" className="text-2xl font-bold text-gray-900">Dashboard</h1>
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

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: "Total Applications",
            value: totalApplications,
            suffix: "",
            color: "text-gray-900",
          },
          {
            label: "Response Rate",
            value: responseRate,
            suffix: "%",
            color: "text-blue-600",
          },
          {
            label: "Interview Rate",
            value: interviewRate,
            suffix: "%",
            color: "text-purple-600",
          },
          {
            label: "Offers Received",
            value: offersCount,
            suffix: "",
            color: "text-green-600",
          },
        ].map(({ label, value, suffix, color }) => (
          <div
            key={label}
            className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-gray-500">{label}</p>
            <p className={`mt-2 text-3xl font-bold ${color}`}>
              {value}
              {suffix}
            </p>
          </div>
        ))}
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
          <h2 data-testid="recent-apps-header" className="text-lg font-semibold text-gray-900">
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
              <li key={app.id} data-testid="app-item">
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
              data-testid="view-all-apps-link"
              to="/applications"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
            >
              View all {items.length} applications →
            </Link>
          </div>
        )}
      </div>
      {items.length > 0 && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Line Chart */}
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 data-testid="over-time-line-chart" className="mb-4 text-lg font-semibold text-gray-900">
              Applications Over Time
            </h2>
            {lineChartData.length < 2 ? (
              <p className="py-8 text-center text-sm text-gray-400">
                Add more applications to see the trend
              </p>
            ) : (
              <Line
                data={{
                  labels: lineChartData.map((d) => d.month),
                  datasets: [
                    {
                      label: "Applications",
                      data: lineChartData.map((d) => d.count),
                      borderColor: "#4f46e5",
                      backgroundColor: "rgba(79, 70, 229, 0.1)",
                      borderWidth: 2,
                      pointBackgroundColor: "#4f46e5",
                      pointRadius: 4,
                      tension: 0.3,
                      fill: true,
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  plugins: {
                    legend: { display: false },
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      ticks: { stepSize: 1 },
                      grid: { color: "#f0f0f0" },
                    },
                    x: {
                      grid: { display: false },
                    },
                  },
                }}
              />
            )}
          </div>

          {/* Pie Chart */}
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 data-testid="by-status-pie-chart" className="mb-4 text-lg font-semibold text-gray-900">
              Applications by Status
            </h2>
            {pieChartData.length === 0 ? (
              <p className="py-8 text-center text-sm text-gray-400">
                No data to display
              </p>
            ) : (
              <div className="flex items-center justify-center">
                <div style={{ width: "280px", height: "280px" }}>
                  <Pie
                    data={{
                      labels: pieChartData.map((d) => d.name),
                      datasets: [
                        {
                          data: pieChartData.map((d) => d.value),
                          backgroundColor: [
                            "#4f46e5",
                            "#eab308",
                            "#a855f7",
                            "#22c55e",
                            "#ef4444",
                          ],
                          borderWidth: 2,
                          borderColor: "#ffffff",
                        },
                      ],
                    }}
                    options={{
                      responsive: true,
                      plugins: {
                        legend: {
                          position: "bottom",
                          labels: {
                            font: { size: 12 },
                            color: "#6b7280",
                            padding: 16,
                          },
                        },
                      },
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
