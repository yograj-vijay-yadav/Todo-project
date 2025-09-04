import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todoList: [],
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todoList.push(action.payload);
    },
    deleteTodo: (state, action) => {
      state.todoList = state.todoList.filter(
        (item) => item.id !== action.payload
      );
    },
    editTodo: (state, action) => {
      const t = state.todoList.find((item) => item.id === action.payload.id);
      if (t) {
        t.todoData = action.payload.todoText;
      }
    },
    todoFinished: (state, action) => {
      const t = state.todoList.find((item) => item.id === action.payload.id);
      if (t) {
        t.finished = action.payload.isFinished;
      }
    },
  },
});

export const { addTodo, deleteTodo, editTodo, todoFinished } =
  todoSlice.actions;
export default todoSlice.reducer;
