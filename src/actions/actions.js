export const todoFinished = (id, isFinished) => ({ type: 'CHANGE_FINISHED', payload: { id, isFinished } });
export const deleteTodo = (id) => ({ type: 'DELETE_TODO', payload: { id } });
export const editTodo = (id, todoText) => ({ type: 'EDIT_TODO', payload: { id, todoText } });
export const addTodo = (todo) => ({ type: 'ADD_TODO', payload: todo });

 