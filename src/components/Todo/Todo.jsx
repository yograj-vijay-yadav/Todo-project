import { useState } from 'react';

function Todo({ id, todoData, isFinished, deleteTodo, editTodo, todoFinished }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todoData);

  return (
    <div style={{ marginBottom: '10px' }}>
      <input
        type="checkbox"
        checked={isFinished}
        onChange={(e) => todoFinished({ id, isFinished: e.target.checked })}
      />

      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
        />
      ) : (
        <span style={{ textDecoration: isFinished ? 'line-through' : 'none' }}>
          {todoData}
        </span>
      )}

      <button
        onClick={() => {
          if (isEditing) {
            editTodo({ id, todoText: editText });
          }
          setIsEditing(!isEditing);
        }}
      >
        {isEditing ? 'Save' : 'Edit'}
      </button>

      <button onClick={() => deleteTodo(id)}>Delete</button>
    </div>
  );
}

export default Todo;
