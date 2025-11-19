import { selector } from "recoil";
import { todoListState, todoFilterState } from "../Atoms/todoAtom";
import type { Todo } from "../Types";

export const filteredTodoListState = selector<Todo[]>({
  key: "filteredTodoListState",
  get: ({ get }) => {
    const filter = get(todoFilterState);
    const list = get(todoListState);
    switch (filter) {
      case "completed":
        return list.filter((t) => t.completed);
      case "pending":
        return list.filter((t) => !t.completed);
      case "all":
      default:
        return list;
    }
  },
});
