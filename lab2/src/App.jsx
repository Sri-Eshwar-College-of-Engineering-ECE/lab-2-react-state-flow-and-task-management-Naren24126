import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';

export default function App() {
  return (
    <div className="app">
      <h1>Task Dashboard</h1>
      <TaskStats />
      <TaskForm />
      <TaskFilter />
      <TaskList />
    </div>
  );
}
