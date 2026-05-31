import { Link } from "react-router-dom";
import type { Application } from "../types/application";
import StatusBadge from "./StatusBadge";

interface ApplicationCardProps {
  application: Application;
}

export default function ApplicationCard({ application }: ApplicationCardProps) {
  const appliedDate = new Date(application.date_applied).toLocaleDateString(
    "en-US",
    { month: "short", day: "numeric", year: "numeric" },
  );

  return (
    <Link
      to={`/applications/${application.id}`}
      className="block rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-gray-900">
            {application.role}
          </h3>
          <p className="mt-0.5 text-sm text-gray-600">{application.company}</p>
        </div>
        <StatusBadge status={application.status} className="ml-2 shrink-0" />
      </div>

      <div className="mt-3 flex items-center gap-3 text-xs text-gray-500">
        <span>{appliedDate}</span>
        {application.salary_min && application.salary_max && (
          <span>
            ${application.salary_min.toLocaleString()} – $
            {application.salary_max.toLocaleString()}
          </span>
        )}
      </div>

      {application.notes && (
        <p className="mt-2 line-clamp-2 text-xs text-gray-500">
          {application.notes}
        </p>
      )}
    </Link>
  );
}
