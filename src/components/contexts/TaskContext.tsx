import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Task = {
  id: number;
  text: string;
  done: boolean;
  favorite: boolean;
};

type TaskContextType = {
  tasks: Task[];
  addTask: (text: string) => void;
  toggleDone: (id: number) => void;
  toggleFavorite: (id: number) => void;
  removeTask: (id: number) => void;
  notification: string | null;
  setNotification: (msg: string | null) => void;
};

const TaskContext = createContext<TaskContextType | null>(null);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  const addTask = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const t: Task = { id: Date.now(), text: trimmed, done: false, favorite: false };
    setTasks(prev => [t, ...prev]);
  };

  const toggleDone = (id: number) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const toggleFavorite = (id: number) => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id !== id) return t;
        const next = { ...t, favorite: !t.favorite };
        // dispara notificação apenas quando vira favorito
        if (!t.favorite && next.favorite) {
          setNotification(`⭐ "${next.text}" foi adicionada aos favoritos!`);
        }
        return next;
      })
    );
  };

  const removeTask = (id: number) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  // Notificação some após 3s
  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => setNotification(null), 3000);
    return () => clearTimeout(timer);
  }, [notification]);

  const value = useMemo(
    () => ({
      tasks,
      addTask,
      toggleDone,
      toggleFavorite,
      removeTask,
      notification,
      setNotification,
    }),
    [tasks, notification]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks deve ser usado dentro de <TaskProvider>");
  return ctx;
}
