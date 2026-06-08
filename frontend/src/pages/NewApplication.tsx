import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { createApplication } from "../store/applicationsSlice";
import ApplicationForm from "../components/ApplicationForm";
import type { ApplicationCreate } from "../types/application";

export default function NewApplication() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((s) => s.applications);

  async function handleSubmit(data: ApplicationCreate) {
    const result = await dispatch(createApplication(data));
    if (createApplication.fulfilled.match(result)) {
      navigate("/applications");
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 data-testid="new-app-title" className="text-2xl font-bold text-gray-900">New Application</h1>
        <p className="mt-1 text-sm text-gray-600">
          Track a new job application
        </p>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <ApplicationForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}
