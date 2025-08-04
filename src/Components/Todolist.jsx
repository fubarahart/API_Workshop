import React from 'react'
import {useContext} from 'react'
import {TodoContext} from "../App4(TodoForm)"

const Todolist = () => {
    const {todo, dispatch}= useContext(TodoContext)
    console.log(useContext(TodoContext))
    console.log(todo);

    const DeleteTask = (id) => {
        console.log(id)
        dispatch({type: "DeleteTask", payload: id})
    }

    const TaskComplete = (id) => {
        dispatch({type: "TaskComplete", payload: id})
    }

    return (
        <div style={{display: "flex", justifyContent: "center", flexDirection: "column",alignItems: "center", gap: "20px", paddingTop: "20px"}}>
            {todo.map(el =>
                <div style={{ background: el.iscompleted ? "green" : "red", border: "1px solid black",
                    borderRadius: "10px",
                width: "30%",
                padding: "20px",
               
            }}>
                <h1>{el.task}</h1>
                <h2>{el.time}</h2>
                <button onClick={() => DeleteTask(el.id)}>Delete</button>
                <button onClick={() => TaskComplete(el.id)}>{el.iscompleted ? "Completed" : "Not Completed"}</button>

            </div>
        )}
    </div>
  )
}

export default Todolist