import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axios";
import type {
  Application,
  ApplicationCreate,
  ApplicationUpdate,
  ApplicationListParams,
} from "../types/application";

interface ApplicationsState {
  items: Application[];
  currentApplication: Application | null;
  loading: boolean;
  error: string | null;
}

const initialState: ApplicationsState = {
  items: [],
  currentApplication: null,
  loading: false,
  error: null,
};

export const fetchApplications = createAsyncThunk(
  "applications/fetchAll",
  async (params?: ApplicationListParams) => {
    const response = await api.get<Application[]>("/applications/", { params });
    return response.data;
  },
);

export const fetchApplicationById = createAsyncThunk(
  "applications/fetchById",
  async (id: number) => {
    const response = await api.get<Application>(`/applications/${id}`);
    return response.data;
  },
);

export const createApplication = createAsyncThunk(
  "applications/create",
  async (data: ApplicationCreate) => {
    const response = await api.post<Application>("/applications/", data);
    return response.data;
  },
);

export const updateApplication = createAsyncThunk(
  "applications/update",
  async ({ id, data }: { id: number; data: ApplicationUpdate }) => {
    const response = await api.put<Application>(`/applications/${id}`, data);
    return response.data;
  },
);

export const deleteApplication = createAsyncThunk(
  "applications/delete",
  async (id: number) => {
    await api.delete(`/applications/${id}`);
    return id;
  },
);

const applicationsSlice = createSlice({
  name: "applications",
  initialState,
  reducers: {
    clearCurrentApplication(state) {
      state.currentApplication = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchApplications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApplications.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchApplications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to fetch applications";
      })

      .addCase(fetchApplicationById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApplicationById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentApplication = action.payload;
      })
      .addCase(fetchApplicationById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to fetch application";
      })

      .addCase(createApplication.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createApplication.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(createApplication.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to create application";
      })

      .addCase(updateApplication.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateApplication.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(
          (app) => app.id === action.payload.id,
        );
        if (index !== -1) state.items[index] = action.payload;
        if (state.currentApplication?.id === action.payload.id) {
          state.currentApplication = action.payload;
        }
      })
      .addCase(updateApplication.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to update application";
      })

      .addCase(deleteApplication.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteApplication.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((app) => app.id !== action.payload);
        if (state.currentApplication?.id === action.payload) {
          state.currentApplication = null;
        }
      })
      .addCase(deleteApplication.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to delete application";
      });
  },
});

export const { clearCurrentApplication, clearError } =
  applicationsSlice.actions;
export default applicationsSlice.reducer;
