import { createSlice } from "@reduxjs/toolkit";
import type { Item } from "../models/Item";
import {
  // getItem as getItemCall,
  getList as getListCall,
} from "../repository/Api";
import type { RootStore } from "./Store";
import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Info } from "../models/common";

type ItemState = {
  item: Item;
  items: Item[];
  listInfo: Info;
};

const initialState = {
  item: {} as Item,
  items: [],
  listInfo: {} as Info,
} satisfies ItemState as ItemState;

export const fetchList = createAsyncThunk("item/getList", async () => {
  const listResponse = getListCall();
  return listResponse;
});

export const itemSlice = createSlice({
  name: "item",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchList.fulfilled, (state, action) => {
      state.items = action.payload.results;
      state.listInfo = action.payload.info;
    });
  },
});

export const selectList = (state: RootStore) => state.items.items;

export default itemSlice.reducer;
