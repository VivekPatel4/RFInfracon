import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAllBanners } from "@/axios/AxiosConfig";

export interface Banner {
  _id: string;
  title?: string;
  desktopImage?: string;
  mobileImage?: string;
  link?: string;
  isActive?: boolean;
  [key: string]: unknown;
}

interface BannerState {
  banners: Banner[];
  loading: boolean;
  error: string | null;
}

const initialState: BannerState = {
  banners: [],
  loading: false,
  error: null,
};

export const fetchBanners = createAsyncThunk(
  "banner/fetchBanners",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getAllBanners();
      return response.data.data;
    } catch (error: unknown) {
      const errResponse = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        errResponse.response?.data?.message || "Failed to fetch banners",
      );
    }
  },
);

const bannerSlice = createSlice({
  name: "banner",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBanners.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBanners.fulfilled, (state, action) => {
        state.loading = false;
        state.banners = action.payload;
      })
      .addCase(fetchBanners.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default bannerSlice.reducer;
