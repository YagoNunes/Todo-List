import { useSetRecoilState } from "recoil";
import type { Todo } from "../Types";
import { todoListState } from "../Atoms/todoAtom";

type Props = {
  todo: Todo;
};

export const TodoItem: React.FC<Props> = ({ todo }) => {
  const setList = useSetRecoilState(todoListState);

  const toggle = () => {
    setList((old) =>
      old.map((t) =>
        t.id === todo.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const remove = () => {
    setList((old) => old.filter((t) => t.id !== todo.id));
  };

  return (
    <li className="flex items-center justify-between gap-4 p-3 rounded-md border bg-white">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={toggle}
          className="w-5 h-5"
        />
        <span
          className={`${todo.completed ? "line-through text-slate-400" : ""}`}
        >
          {todo.text}
        </span>
      </div>

      <button onClick={remove} className="px-2 py-1 bg-red-200 rounded-md">
        Remover
      </button>
    </li>
  );
};

export default TodoItem;
