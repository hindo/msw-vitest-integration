import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { getListCall } from "../repository/Location";
import type { Location } from "../models/Location";
import type { Info } from "../models/common";
import type { RootStore } from "./Store";

type LocationSliceState = {
  locations: Location[];
  info?: Info;
  status: "idle" | "pending" | "fulfilled" | "rejected";
  error?: string;
};

export const fetchLocations = createAsyncThunk("location/getList", getListCall);

const initialState = {
  locations: [],
  status: "idle",
} satisfies LocationSliceState as LocationSliceState;

export const locationSlice = createSlice({
  name: "location",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addAsyncThunk(fetchLocations, {
      pending: (state) => {
        state.status = "pending";
      },
      fulfilled: (state, action) => {
        state.status = "fulfilled";
        state.locations = action.payload.results;
        state.info = action.payload.info;
      },
      rejected: (state, action) => {
        state.status = "rejected";
        state.error = action.error.message;
      },
    });
  },
});

export const selectLocations = (state: RootStore) => state.locations.locations;

export default locationSlice.reducer;
