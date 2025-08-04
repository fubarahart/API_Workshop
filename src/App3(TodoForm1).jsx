//Video 072
import React from 'react';
import {useState, createContext} from 'react';
import TodoForm1 from './Components/Todoform';
import TodoList1 from './Components/Todolist';


export const TodoContext = createContext() //i create new component to give me the permission to share data between components

function App() {
  const [todo, setTodo] = useState([{id: 1, task: "Drink Coffee", time: "8:00 AM", iscompleted:false}]);


  

  return (
    <TodoContext.Provider value={{todo,setTodo}}>
      <TodoForm1/>
      <TodoList1 />
    </TodoContext.Provider>

    
    
  )
}

export default App;
