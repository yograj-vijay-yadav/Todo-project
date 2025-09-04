// import { useContext, useReducer, useState } from 'react'
// import AddTodo from './addTodo/addTodo'
// import './App.css'
// import TodoList from './components/TodoList/TodoList'
// import TodoContext from './context/TodoContext.js'
// import TodoDispatchContext from './context/TodoDispatcgContext.js'
// import todoReducers from './Reducers/todoReducers.js'
// import
// function App() {
//  const [list,Dispatch]=useReducer(todoReducers,['']);
//   return (

//    <TodoContext.Provider value={{list}}>
//          <TodoDispatchContext.Provider value={{Dispatch}}>
//             <AddTodo />
//             <TodoList />
//          </TodoDispatchContext.Provider>
//   </TodoContext.Provider>
//   )
// }

// export default App   import Todo from "../Todo/Todo";
// import TodoContext from "../../context/TodoContext.js";
// import { useContext } from "react";
// import TodoDispatchContext from "../../context/TodoDispatcgContext.js";

// function TodoList() {
//   const { list} = useContext(TodoContext);
//   const {Dispatch}=useContext(TodoDispatchContext);

//        function changeFinished(todo,isFinished){ 
//             Dispatch({type:'CHANGE_FINISHED',payload:{ id:todo.id, isFinished:isFinished}});
//           }
//         function onDelete(todo){
//             Dispatch({type:'DELETE_TODO',payload:{ id:todo.id}}); 
//           }
//         function  onEdit(todo,todoText){
//             Dispatch({type:'EDIT_TODO',payload:{ id:todo.id, todoText:todo.todoData}});
//           }
//   return (
//     <div>
//       {list.length > 0 &&
//         list.map(todo => <Todo
//           key={todo.id}
//           id={todo.id}
//           isFinished={todo.finished}
//           todoData={todo.todoData}
//           changeFinished={(isFinished)=>changeFinished(todo,isFinished)}
//           onDelete={()=>onDelete(todo)}
//           onEdit={(todoText)=>onEdit(todo,todoText)}
//         />)}
//     </div>
//   );
// }

// export default TodoList;
// import { useState } from "react";
// import TodoContext from "../../context/TodoContext";
// import { useContext } from "react";
// function Todo({todoData,isFinished,changeFinished,onDelete,onEdit}) {
//   const {list,setlist}=useContext(TodoContext);
//   const [Finished,setFinished]=useState(isFinished);
//   const [isEditing,setIsEditing]=useState(false);
//   const [editText,setEditText]=useState(todoData);
//     return(
//      <div>
       
//        <input 
//          type="checkbox"
//          checked={Finished} 
//          onChange={(e) =>{
//           setFinished(e.target.checked)
//           changeFinished(e.target.checked)
//           }}/>
//         {(isEditing) ? <input  type="text" value={editText} onChange={(e)=>setEditText(e.target.value)} /> : todoData}
          
//        <button onClick={()=>{
//         setIsEditing(!isEditing); 
//         onEdit(editText)}}>
//         {(!isEditing)? 'Edit' : 'save'}</button>
//        <button onClick={onDelete}>Delete</button>
//      </div>
//     )
// }
// export default Todo;import { useState } from "react";
// import { useContext } from "react";
// import TodoDispatchContext from "../context/TodoDispatcgContext.js";

// function AddTodo({ updateList }) {
//     const [inputText, setInputText] = useState('');
//     const {Dispatch}=useContext(TodoDispatchContext);
//     return (
//         <div>
//         <input
//           type="text"
//           value={inputText}
//           placeholder="add your next todo"
//           onChange={(e) => setInputText(e.target.value)}
//         />

//          <button onClick={() => {
//             Dispatch({type:'ADD_TODO',payload:{ id:Math.random(), todoData:inputText, finished:false}});
//             setInputText('');
//           }}>Add</button>

//         </div>
//     )
// }
// export default AddTodo; import { createContext } from "react";

// export default createContext(null);