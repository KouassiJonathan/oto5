import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  taskList: [],
  filter: "all",
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,

  reducers: {
    addTask: (state, action) => {
      state.taskList.push({
        id: Date.now(),
        description: action.payload,
        isDone: false,
      });
    },

    deleteTask: (state, action) => {
      state.taskList = state.taskList.filter(
        (task) => task.id !== action.payload
      );
    },

    toggleTask: (state, action) => {
      const task = state.taskList.find(
        (task) => task.id === action.payload
      );

      if (task) {
        task.isDone = !task.isDone;
      }
    },

    editTask: (state, action) => {
      const { id, description } = action.payload;

      const task = state.taskList.find(
        (task) => task.id === id
      );

      if (task) {
        task.description = description;
      }
    },

    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const {
  addTask,
  deleteTask,
  toggleTask,
  editTask,
  setFilter,
} = taskSlice.actions;

export default taskSlice.reducer;