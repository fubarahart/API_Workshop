import React from 'react'
import {useState, useContext} from "react"
import { TodoContext} from "../App3(TodoForm1)"

const Todoform = () => {
    const [task, setTask] = useState('')
    const[time,setTime] = useState('')
    const {setTodo, todo} = useContext (TodoContext)


    const addtask=(e)=>{
        e.preventDefault() // Prevent page reload on form submission
        // Check if both task and time are provided
        if(time && task){
            const data= {task,time, iscompleted: false,id:Math.random()}
        setTodo([...todo,data])
        }
        else{
            alert("Please fill in all fields")
        }
        
    }
  return (
    <div style={{display:"flex",justifyContent:"center",alignItems:"center", background:"black",height:"200px",marginBottom:"10px", paddingBottom: "40px"}}>
        <form action="" style={{display:"flex",width:"30%",flexDirection:"column",gap:"20px",color:"white",textAlign:"center"}}>
            <span>Task</span><input type="text" placeholder = "Add Task" 
            onChange={e => setTask(e.target.value)}/>

            <span>Time</span><input type="time" placeholder="" 
            onChange={e => setTime(e.target.value)}/>
            <button onClick={addtask}>add</button>
        </form>

    </div>
  )
}

export default Todoform