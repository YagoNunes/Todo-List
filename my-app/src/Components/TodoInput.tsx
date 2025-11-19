import React, { useState } from "react";
import { useSetRecoilState } from "recoil";
import { todoListState } from "../Atoms/todoAtom";

const generateId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`;

export const TodoInput: React.FC = () => {
  const [text, setText] = useState("");
  const setList = useSetRecoilState(todoListState);

  const addTodo = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setList((old) => [
      ...old,
      {
        id: generateId(),
        text: trimmed,
        completed: false,
        createdAt: Date.now(),
      },
    ]);
    setText("");
  };

  return (
    <form onSubmit={addTodo} className="flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Adicionar nova tarefa..."
        className="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
        aria-label="Nova tarefa"
      />
      <button
        type="submit"
        className="px-4 py-2 rounded-lg bg-sky-600 text-white font-medium hover:bg-sky-700 transition"
      >
        Adicionar
      </button>
    </form>
  );
};

export default TodoInput;
