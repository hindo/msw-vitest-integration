import { useDispatch, useSelector } from "react-redux";
import type { RootStore, AppDispatch } from "../store/Store";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootStore>();
