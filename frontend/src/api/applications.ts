import api from "./axios";
import type {
  Application,
  ApplicationCreate,
  ApplicationUpdate,
} from "../types/application";

export const getApplications = async (
  status?: string,
  company?: string,
): Promise<Application[]> => {
  const params: Record<string, string> = {};
  if (status) params.status = status;
  if (company) params.company = company;

  const response = await api.get("/applications", { params });

  return response.data;
};

export const getApplication = async (id: number): Promise<Application> => {
  const response = await api.get(`/applications/${id}`);

  return response.data;
};

export const createApplication = async (
  payload: ApplicationCreate,
): Promise<Application> => {
  const response = await api.post("/applications", payload);

  return response.data;
};

export const updateApplication = async (
  id: number,
  payload: ApplicationUpdate,
): Promise<Application> => {
  const response = await api.put(`/applications/${id}`, payload);

  return response.data;
};

export const deleteApplication = async (id: number): Promise<void> => {
  await api.delete(`/applications/${id}`);
};
