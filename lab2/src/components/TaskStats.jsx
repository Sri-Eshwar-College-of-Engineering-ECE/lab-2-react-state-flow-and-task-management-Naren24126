import { useSelector } from 'react-redux';

export default function TaskStats() {
  const items = useSelector(state => state.tasks.items);
  const counts = items.reduce(
    (acc, t) => ({ ...acc, [t.status]: (acc[t.status] || 0) + 1 }),
    {}
  );

  return (
    <div className="task-stats">
      <span>Total: {items.length}</span>
      <span>⏳ Pending: {counts['pending'] || 0}</span>
      <span>🔄 In Progress: {counts['in-progress'] || 0}</span>
      <span>✅ Done: {counts['done'] || 0}</span>
    </div>
  );
}
