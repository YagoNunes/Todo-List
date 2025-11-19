import { atom } from "recoil";
import type { Todo } from "../Types";


export const todoListState = atom<Todo[]>({
  key: "todoListState",
  default: [],
});

export type FilterType = "all" | "completed" | "pending";

export const todoFilterState = atom<FilterType>({
  key: "todoFilterState",
  default: "all",
});
