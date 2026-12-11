import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../api/axiosInstance';

export const createApplication = createAsyncThunk(
  'applications/createApplication',
  async ({ jobId, coverLetter }, thunkAPI) => {
    try {
      const res = await axiosInstance.post('/application/create', { jobId, coverLetter });
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || 'Could not submit application');
    }
  }
);

export const fetchMyApplications = createAsyncThunk(
  'applications/fetchMyApplications',
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get('/application/my-applications');
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || 'Could not fetch applications');
    }
  }
);

const applicationSlice = createSlice({
  name: 'applications',
  initialState: {
    list: [],
    loading: false,
    error: null
  },
  reducers: {
    clearApplicationError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createApplication.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createApplication.fulfilled, (state, action) => {
        state.loading = false;
        state.list.push(action.payload.application);
      })
      .addCase(createApplication.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchMyApplications.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMyApplications.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.applications;
      })
      .addCase(fetchMyApplications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearApplicationError } = applicationSlice.actions;
export default applicationSlice.reducer;