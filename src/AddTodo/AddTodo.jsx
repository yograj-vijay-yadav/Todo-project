import { useState } from 'react';

function AddTodo({addTodo}) {
 
  const [inputText, setInputText] = useState('');

  const handleAdd = () => {
    if (!inputText.trim()) return;
    // dispatch({
    //   type: 'ADD_TODO',
    //   payload: { id: Date.now(), todoData: inputText.trim(), finished: false }
    // });
    addTodo({ id: Date.now(), todoData: inputText.trim(), finished: false });
    setInputText('');
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={inputText}
        placeholder="Add your next todo"
        onChange={(e) => setInputText(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddTodo;
