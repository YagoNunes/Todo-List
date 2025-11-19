import React from "react";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { filteredTodoListState } from "../Selectors/todoSelectors";
import { todoFilterState } from "../Atoms/todoAtom";
import TodoItem from "./TodoItem";

export const TodoList: React.FC = () => {
  const list = useRecoilValue(filteredTodoListState);
  const setFilter = useSetRecoilState(todoFilterState);

  return (
    <div className="mt-4">
      <div className="flex gap-2 mb-3">
        <button onClick={() => setFilter("all")} className="px-3 py-1 rounded-md border">Todas</button>
        <button onClick={() => setFilter("completed")} className="px-3 py-1 rounded-md border">Concluídas</button>
        <button onClick={() => setFilter("pending")} className="px-3 py-1 rounded-md border">Pendentes</button>
      </div>

      {list.length === 0 ? (
        <p className="text-sm text-slate-500">Nenhuma tarefa encontrada.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {list.map((t) => (
            <TodoItem key={t.id} todo={t} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoList;
