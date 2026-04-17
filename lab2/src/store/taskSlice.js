import { createSlice } from '@reduxjs/toolkit';

const taskSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: [],
    filter: 'all', // all | pending | in-progress | done
  },
  reducers: {
    addTask: (state, { payload }) => {
      state.items.push({ id: Date.now(), title: payload, status: 'pending' });
    },
    updateStatus: (state, { payload: { id, status } }) => {
      const task = state.items.find(t => t.id === id);
      if (task) task.status = status;
    },
    deleteTask: (state, { payload }) => {
      state.items = state.items.filter(t => t.id !== payload);
    },
    setFilter: (state, { payload }) => {
      state.filter = payload;
    },
  },
});

export const { addTask, updateStatus, deleteTask, setFilter } = taskSlice.actions;

export const selectFiltered = state =>
  state.tasks.filter === 'all'
    ? state.tasks.items
    : state.tasks.items.filter(t => t.status === state.tasks.filter);

export default taskSlice.reducer;
