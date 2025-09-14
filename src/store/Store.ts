import { configureStore } from "@reduxjs/toolkit";
import itemReducer from "./ItemReducer";
import locationReducer from "./LocationReducer";

export const store = configureStore({
  reducer: {
    items: itemReducer,
    locations: locationReducer,
  },
});

export type RootStore = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
