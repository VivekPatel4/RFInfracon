import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { getAllProjects, getHomeData } from "@/axios/AxiosConfig";

export interface Project {
  _id: string;
  title: string;
  category: string;
  location: string;
  projectImages: string[];
  description: string;
  duration?: string;
  features?: string[];
  [key: string]: unknown;
}

interface ProjectState {
  projects: Project[];
  homeProjects: Project[];
  loading: boolean;
  error: string | null;
}

const initialState: ProjectState = {
  projects: [],
  homeProjects: [],
  loading: false,
  error: null,
};

export const fetchProjects = createAsyncThunk(
  "project/fetchProjects",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getAllProjects();
      return response.data.data;
    } catch (error: unknown) {
      const errResponse = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        errResponse.response?.data?.message || "Failed to fetch projects",
      );
    }
  },
);

export const fetchHomeProjects = createAsyncThunk(
  "project/fetchHomeProjects",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getHomeData();
      return response.data.data;
    } catch (error: unknown) {
      const errResponse = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        errResponse.response?.data?.message || "Failed to fetch home projects",
      );
    }
  },
);

const projectSlice = createSlice({
  name: "project",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchHomeProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHomeProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.homeProjects = action.payload;
      })
      .addCase(fetchHomeProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default projectSlice.reducer;
