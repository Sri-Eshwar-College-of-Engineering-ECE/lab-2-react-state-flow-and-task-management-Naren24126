import { useDispatch } from 'react-redux';
import { updateStatus, deleteTask } from '../store/taskSlice';

const STATUSES = ['pending', 'in-progress', 'done'];

const STATUS_COLORS = {
  pending: '#f59e0b',
  'in-progress': '#3b82f6',
  done: '#10b981',
};

export default function TaskItem({ task }) {
  const dispatch = useDispatch();

  return (
    <div className="task-item" style={{ borderLeft: `4px solid ${STATUS_COLORS[task.status]}` }}>
      <span className="task-title">{task.title}</span>
      <div className="task-controls">
        <select
          value={task.status}
          onChange={e => dispatch(updateStatus({ id: task.id, status: e.target.value }))}
        >
          {STATUSES.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button onClick={() => dispatch(deleteTask(task.id))} className="delete-btn">✕</button>
      </div>
    </div>
  );
}
