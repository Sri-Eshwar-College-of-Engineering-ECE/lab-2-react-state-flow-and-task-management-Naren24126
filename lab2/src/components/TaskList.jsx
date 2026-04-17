import { useSelector } from 'react-redux';
import { selectFiltered } from '../store/taskSlice';
import TaskItem from './TaskItem';

export default function TaskList() {
  const tasks = useSelector(selectFiltered);

  if (!tasks.length) return <p className="empty">No tasks found.</p>;

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
