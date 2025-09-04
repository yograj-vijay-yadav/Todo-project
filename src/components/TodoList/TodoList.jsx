import { useSelector } from 'react-redux';
import Todo from '../Todo/Todo';

function TodoList({ deleteTodo, editTodo, todoFinished }) {
  const list = useSelector((state) => state.todo.todoList);

  return (
    <div>
      {list.length > 0 ? (
        list.map((todo) => (
          <Todo
            key={todo.id}
            id={todo.id}
            isFinished={todo.finished}
            todoData={todo.todoData}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
            todoFinished={todoFinished}
          />
        ))
      ) : (
        <p>No todos yet.</p>
      )}
    </div>
  );
}

export default TodoList;
