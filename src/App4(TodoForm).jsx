//Video 072
import React, { useReducer } from 'react';
import {useState, createContext} from 'react';
import TodoForm from './Components/Todoform';
import TodoList from './Components/Todolist';


export const TodoContext = createContext() //i create new component to give me the permission to share data between components

const reducer=(state, action) => {
  switch (action.type) {
    case "AddTask":
      return [...state, action.payload];
    case "DeleteTask":
      return state.filter(el => el.id !== action.payload);
    case "TaskComplete":
      return state.map(el=>el.id===action.payload ? {...el,iscompleted: !el.iscompleted}:el )
    default:
      return state
  }
}


function App() {

  const [todo, dispatch] = useReducer (reducer,[{id: 1, task: "Drink Coffee", time: "8:00 AM", iscompleted:false}]);




  return (
    <TodoContext.Provider value={{todo, dispatch}}>
      <TodoForm/>
      <TodoList />
    </TodoContext.Provider>
    

    

    
    
  )
}

export default App;
