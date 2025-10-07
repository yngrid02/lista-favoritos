import React, { useState, useEffect } from "react";
import "./App.css";

type Todo = {
  id: number;
  text: string;
  done: boolean;
  favorite: boolean;
};

const App: React.FC = () => {
  const [value, setValue] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  const addTodo = (event: React.FormEvent) => {
    event.preventDefault();
    if (!value.trim()) return;
    const newTodo: Todo = {
      id: Date.now(),
      text: value.trim(),
      done: false,
      favorite: false,
    };
    setTodos([...todos, newTodo]);
    setValue("");
  };

  const toggleDone = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  const toggleFavorite = (id: number) => {
    setTodos(todos.map(todo => {
      if (todo.id === id) {
        const updated = { ...todo, favorite: !todo.favorite };
       
        if (updated.favorite) {
          setNotification(`⭐ "${updated.text}" foi adicionada aos favoritos!`);
        }
        return updated;
      }
      return todo;
    }));
  };

  const removeTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  return (
    <div className="list-container">
      <form onSubmit={addTodo}>
        <input
          type="text"
          value={value}
          onChange={event => setValue(event.target.value)}
          placeholder="Digite uma tarefa"
        />
        <button type="submit">Adicionar</button>
      </form>

      <ul>
        {todos.map(todo => (
          <li key={todo.id} className={todo.done ? "done" : ""}>
            <span>{todo.text}</span>
            <div className="actions">
              <button onClick={() => toggleDone(todo.id)}>
                {todo.done ? "Desmarcar" : "Concluir"}
              </button>
              <button onClick={() => toggleFavorite(todo.id)}>
                {todo.favorite ? "★" : "☆"}
              </button>
              <button onClick={() => removeTodo(todo.id)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>

      {/* Notificacao visual */}
      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}
    </div>
  );
};

export default App;
