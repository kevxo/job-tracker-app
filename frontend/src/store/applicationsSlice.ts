import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "../api/applications";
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
    const status = params?.status ? params.status : null;
    const company = params?.company ? params.company : null;


    return await api.getApplications(status, company);
  },
);

export const fetchApplicationById = createAsyncThunk(
  "applications/fetchById",
  async (id: number) => {
    return await api.getApplication(id);
  },
);

export const createApplication = createAsyncThunk(
  "applications/create",
  async (data: ApplicationCreate) => {
    return await api.createApplication(data);
  },
);

export const updateApplication = createAsyncThunk(
  "applications/update",
  async ({ id, data }: { id: number; data: ApplicationUpdate }) => {
    return await api.updateApplication(id, data);
  },
);

export const deleteApplication = createAsyncThunk(
  "applications/delete",
  async (id: number) => {
    await api.deleteApplication(id);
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
