import React from 'react'
import {useContext} from 'react'
import {TodoContext} from "../App3(TodoForm1)"

const Todolist = () => {
    const {todo, setTodo}= useContext(TodoContext)
    console.log(useContext(TodoContext))
    console.log(todo);

    const RemoveTask = (id) => {
        setTodo(todo.filter(el => el.id !== id))
    }

    const TaskComplete = (id) => {
        setTodo(todo.map(el => el.id==id ? {...el, iscompleted: !el.iscompleted} : el))       
    }

    return (
        <div style={{display: "flex", justifyContent: "center", }}>
            {todo.map(el =>
                <div style={{ background: el.iscompleted ? "green" : "red", border: "1px solid black",
                    borderRadius: "10px",
                width: "30%",
                padding: "20px",
               
            }}>
                <h1>{el.task}</h1>
                <h2>{el.time}</h2>
                <button onClick={() => RemoveTask(el.id)}>Delete</button>
                <button onClick={() => TaskComplete(el.id)}>{el.iscompleted ? "Completed" : "Not Completed"}</button>

            </div>
        )}
    </div>
  )
}

export default Todolist