import React from "react";
import TodoInput from "./Components/TodoInput";
import TodoList from "./Components/TodoList";

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex items-start justify-center p-6">
      <div className="w-full max-w-2xl">
        <header className="mb-6">
          <h1 className="text-3xl font-bold mb-2">To-Do List (Recoil)</h1>
          <p className="text-sm text-slate-500">Adicione, filtre, conclua e remova tarefas — estado global com Recoil.</p>
        </header>

        <main className="bg-white p-6 rounded-xl shadow">
          <TodoInput />
          <TodoList />
        </main>
      </div>
    </div>
  );
};

export default App;

