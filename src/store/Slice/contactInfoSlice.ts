import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { GetAllContactInfo } from "@/axios/AxiosConfig";

interface ContactInfo {
  _id: string;
  email: string;
  phoneNumber: string;
  address: string;
  mapLink?: string;
  isMobileHeaderInclude?: boolean;
  isFooterInclude?: boolean;
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
}

interface ContactInfoState {
  contactInfo: ContactInfo[];
  loading: boolean;
  error: string | null;
}

const initialState: ContactInfoState = {
  contactInfo: [],
  loading: false,
  error: null,
};

export const fetchContactInfo = createAsyncThunk(
  "contactInfo/fetchContactInfo",
  async (_, { rejectWithValue }) => {
    try {
      const response = await GetAllContactInfo();
      // Assuming response.data.data contains the array of contact info
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch contact info",
      );
    }
  },
);

const contactInfoSlice = createSlice({
  name: "contactInfo",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContactInfo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchContactInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.contactInfo = action.payload;
      })
      .addCase(fetchContactInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default contactInfoSlice.reducer;
