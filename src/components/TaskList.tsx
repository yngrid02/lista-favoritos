import TaskItem from "./TaskItem";
import { type Task } from '../contexts/TaskContext';
type Props = {
  items: Task[];
};

const TaskList: React.FC<Props> = ({ items }) => {
  const hasTasks = items && items.length > 0;

  return (
    <section className="task-list">
      {hasTasks ? (
        <ul>
          {items.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      ) : (
        <p className="empty-message">Nenhuma tarefa cadastrada no momento.</p>
      )}
    </section>
  );
};

export default TaskList;
