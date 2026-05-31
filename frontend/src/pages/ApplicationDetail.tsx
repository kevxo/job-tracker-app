import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  fetchApplicationById,
  updateApplication,
  deleteApplication,
  clearCurrentApplication,
} from "../store/applicationsSlice";
import ApplicationForm from "../components/ApplicationForm";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";
import type { ApplicationCreate } from "../types/application";

export default function ApplicationDetail() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { currentApplication, loading, error } = useAppSelector(
    (s) => s.applications,
  );
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (id) dispatch(fetchApplicationById(Number(id)));
    return () => {
      dispatch(clearCurrentApplication());
    };
  }, [id, dispatch]);

  async function handleUpdate(data: ApplicationCreate) {
    if (!id) return;
    const result = await dispatch(
      updateApplication({ id: Number(id), data }),
    );
    if (updateApplication.fulfilled.match(result)) {
      setEditing(false);
    }
  }

  async function handleDelete() {
    if (!id) return;
    const result = await dispatch(deleteApplication(Number(id)));
    if (deleteApplication.fulfilled.match(result)) {
      navigate("/applications");
    }
  }

  if (loading && !currentApplication) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  if (!currentApplication) {
    return (
      <div className="py-24 text-center">
        <p className="text-sm text-gray-500">Application not found.</p>
        <Link
          to="/applications"
          className="mt-2 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-500"
        >
          ← Back to applications
        </Link>
      </div>
    );
  }

  const app = currentApplication;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            to="/applications"
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            ← Back to applications
          </Link>
          <h1 className="mt-2 text-2xl font-bold text-gray-900">{app.role}</h1>
          <p className="text-lg text-gray-600">{app.company}</p>
        </div>
        <StatusBadge status={app.status} />
      </div>

      {error && (
        <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {editing ? (
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Edit Application
            </h2>
            <button
              onClick={() => setEditing(false)}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Cancel
            </button>
          </div>
          <ApplicationForm
            initialData={app}
            onSubmit={handleUpdate}
            loading={loading}
          />
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="divide-y divide-gray-200">
            <DetailRow
              label="Date Applied"
              value={new Date(app.date_applied).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            />
            {(app.salary_min || app.salary_max) && (
              <DetailRow
                label="Salary Range"
                value={`$${app.salary_min?.toLocaleString() ?? "?"} – $${app.salary_max?.toLocaleString() ?? "?"}`}
              />
            )}
            {app.job_url && (
              <DetailRow
                label="Job URL"
                value={
                  <a
                    href={app.job_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:text-indigo-500"
                  >
                    {app.job_url}
                  </a>
                }
              />
            )}
            {app.contact_name && (
              <DetailRow label="Contact Name" value={app.contact_name} />
            )}
            {app.contact_email && (
              <DetailRow
                label="Contact Email"
                value={
                  <a
                    href={`mailto:${app.contact_email}`}
                    className="text-indigo-600 hover:text-indigo-500"
                  >
                    {app.contact_email}
                  </a>
                }
              />
            )}
            {app.notes && <DetailRow label="Notes" value={app.notes} />}
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
            <button
              onClick={() => setEditing(true)}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              Edit
            </button>
            <button
              onClick={() => setConfirmDelete(true)}
              className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      )}

      <Modal
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title="Delete Application"
      >
        <p className="text-sm text-gray-600">
          Are you sure you want to delete the application for{" "}
          <strong>{app.role}</strong> at <strong>{app.company}</strong>? This
          action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={() => setConfirmDelete(false)}
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </Modal>
    </div>
  );
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="px-6 py-4">
      <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-gray-900">{value}</dd>
    </div>
  );
}
