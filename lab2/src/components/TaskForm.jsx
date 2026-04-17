import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../store/taskSlice';

export default function TaskForm() {
  const [title, setTitle] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = e => {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch(addTask(title.trim()));
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="New task title..."
      />
      <button type="submit">Add Task</button>
    </form>
  );
}
