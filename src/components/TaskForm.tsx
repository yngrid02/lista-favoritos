import { useState, type FormEvent, type ChangeEvent, useCallback } from "react";
import { useTasks } from '../contexts/TaskContext';

const TaskForm: React.FC = () => {
  const { addTask } = useTasks();
  const [value, setValue] = useState("");

  const onChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  }, []);

  const onSubmit = useCallback((e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;
    addTask(text);
    setValue("");
  }, [addTask, value]);

  const isEmpty = value.trim().length === 0;

  return (
    <form onSubmit={onSubmit} aria-label="Adicionar nova tarefa">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Adicionar nova tarefa"
        aria-label="Digite a descrição da tarefa"
      />
      <button type="submit" disabled={isEmpty} title={isEmpty ? "Digite uma tarefa" : "Adicionar"}>
        Adicionar
      </button>
    </form>
  );
};

export default TaskForm;
