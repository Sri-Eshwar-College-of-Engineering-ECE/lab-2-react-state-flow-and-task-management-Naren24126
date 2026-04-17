import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../store/taskSlice';

const FILTERS = ['all', 'pending', 'in-progress', 'done'];

export default function TaskFilter() {
  const dispatch = useDispatch();
  const current = useSelector(state => state.tasks.filter);

  return (
    <div className="task-filter">
      {FILTERS.map(f => (
        <button
          key={f}
          onClick={() => dispatch(setFilter(f))}
          className={current === f ? 'active' : ''}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
