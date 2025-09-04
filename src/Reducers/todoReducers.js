export default function todoReducers(state=[], action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload];

    case 'CHANGE_FINISHED':
      return state.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, finished: action.payload.isFinished }
          : todo
      );

    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.payload.id);

    case 'EDIT_TODO':
      return state.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, todoData: action.payload.todoText }
          : todo
      );

    default:
      return state;
  }
}
