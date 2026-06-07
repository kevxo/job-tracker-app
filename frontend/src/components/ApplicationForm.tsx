import { useState } from "react";
import {
  APPLICATION_STATUSES,
  STATUS_LABELS,
  type ApplicationCreate,
  type Application,
  type ApplicationStatus,
} from "../types/application";

interface ApplicationFormProps {
  initialData?: Application;
  onSubmit: (data: ApplicationCreate) => void;
  loading?: boolean;
}

const emptyForm: ApplicationCreate = {
  company: "",
  role: "",
  status: "applied",
  date_applied: new Date().toISOString().split("T")[0],
  salary_min: null,
  salary_max: null,
  job_url: null,
  notes: null,
  contact_name: null,
  contact_email: null,
};

export default function ApplicationForm({
  initialData,
  onSubmit,
  loading = false,
}: ApplicationFormProps) {
  const [form, setForm] = useState<ApplicationCreate>(
    initialData
      ? {
          company: initialData.company,
          role: initialData.role,
          status: initialData.status,
          date_applied: initialData.date_applied,
          salary_min: initialData.salary_min,
          salary_max: initialData.salary_max,
          job_url: initialData.job_url,
          notes: initialData.notes,
          contact_name: initialData.contact_name,
          contact_email: initialData.contact_email,
        }
      : emptyForm,
  );

  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!form.company.trim()) newErrors.company = "Company is required";
    if (!form.role.trim()) newErrors.role = "Role is required";
    if (!form.date_applied) newErrors.date_applied = "Date applied is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) onSubmit(form);
  }

  function updateField<K extends keyof ApplicationCreate>(
    key: K,
    value: ApplicationCreate[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
  }

  const inputClass =
    "block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500";
  const errorInputClass =
    "block w-full rounded-md border border-red-300 px-3 py-2 text-sm shadow-sm placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Company *
          </label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => updateField("company", e.target.value)}
            className={errors.company ? errorInputClass : inputClass}
            placeholder="e.g. Google"
          />
          {errors.company && (
            <p className="mt-1 text-xs text-red-600">{errors.company}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Role *
          </label>
          <input
            type="text"
            value={form.role}
            onChange={(e) => updateField("role", e.target.value)}
            className={errors.role ? errorInputClass : inputClass}
            placeholder="e.g. Software Engineer"
          />
          {errors.role && (
            <p className="mt-1 text-xs text-red-600">{errors.role}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Status
          </label>
          <select
            value={form.status}
            onChange={(e) =>
              updateField("status", e.target.value as ApplicationStatus)
            }
            className={inputClass}
          >
            {APPLICATION_STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Date Applied *
          </label>
          <input
            type="date"
            value={form.date_applied}
            onChange={(e) => updateField("date_applied", e.target.value)}
            className={errors.date_applied ? errorInputClass : inputClass}
          />
          {errors.date_applied && (
            <p className="mt-1 text-xs text-red-600">{errors.date_applied}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Salary Min
          </label>
          <input
            type="number"
            value={form.salary_min ?? ""}
            onChange={(e) =>
              updateField(
                "salary_min",
                e.target.value ? Number(e.target.value) : null,
              )
            }
            className={inputClass}
            placeholder="e.g. 80000"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Salary Max
          </label>
          <input
            type="number"
            value={form.salary_max ?? ""}
            onChange={(e) =>
              updateField(
                "salary_max",
                e.target.value ? Number(e.target.value) : null,
              )
            }
            className={inputClass}
            placeholder="e.g. 120000"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Job URL
        </label>
        <input
          type="url"
          value={form.job_url ?? ""}
          onChange={(e) => updateField("job_url", e.target.value || null)}
          className={inputClass}
          placeholder="https://..."
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Contact Name
          </label>
          <input
            type="text"
            value={form.contact_name ?? ""}
            onChange={(e) =>
              updateField("contact_name", e.target.value || null)
            }
            className={inputClass}
            placeholder="e.g. Jane Doe"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Contact Email
          </label>
          <input
            type="email"
            value={form.contact_email ?? ""}
            onChange={(e) =>
              updateField("contact_email", e.target.value || null)
            }
            className={inputClass}
            placeholder="e.g. jane@company.com"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Notes
        </label>
        <textarea
          value={form.notes ?? ""}
          onChange={(e) => updateField("notes", e.target.value || null)}
          rows={3}
          className={inputClass}
          placeholder="Any additional notes..."
        />
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading
            ? "Saving..."
            : initialData
              ? "Update Application"
              : "Add Application"}
        </button>
      </div>
    </form>
  );
}
