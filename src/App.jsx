import AddTodo from './addTodo/addTodo';
import TodoList from './components/TodoList/TodoList';
import { useDispatch } from 'react-redux';
import { bindActionCreators } from 'redux';
import { addTodo, editTodo, deleteTodo, todoFinished } from './slices/todoSlices';

function App() { 
  const dispatch = useDispatch(); // ✅ FIX
  const actions = bindActionCreators(
    { addTodo, deleteTodo, editTodo, todoFinished },
    dispatch
  );

  return (
    <div className="app">
      <h1>Todo App (Redux Toolkit)</h1>
      <AddTodo addTodo={actions.addTodo} />
      <TodoList
        deleteTodo={actions.deleteTodo}
        editTodo={actions.editTodo}
        todoFinished={actions.todoFinished}
      />
    </div>
  );
}

export default App;
