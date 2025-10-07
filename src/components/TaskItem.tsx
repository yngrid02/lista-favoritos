import { useTasks, type Task } from '../contexts/TaskContext';
interface TaskItemProps {
  task: Task;
}

function TaskItem({ task }: TaskItemProps) {
  const { toggleDone, toggleFavorite, removeTask } = useTasks();

  return (
    <li className={task.done ? "done" : ""}>
      <span>{task.text}</span>
      <div>
        <button
          onClick={() => toggleDone(task.id)}
          title={task.done ? "Desmarcar tarefa" : "Concluir tarefa"}
        >
          {task.done ? "Desmarcar" : "Concluir"}
        </button>

        <button
          onClick={() => toggleFavorite(task.id)}
          title={task.favorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
        >
          {task.favorite ? "★" : "☆"}
        </button>

        <button onClick={() => removeTask(task.id)} title="Excluir tarefa">
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
