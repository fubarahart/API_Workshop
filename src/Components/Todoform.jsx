import React from 'react'
import {useState, useContext} from "react"
import { TodoContext} from "../App4(TodoForm)"

const Todoform = () => {
    const [task, setTask] = useState('')
    const[time,setTime] = useState('')
    const {dispatch, todo} = useContext (TodoContext)


    const addtask=(e)=>{
        e.preventDefault() // Prevent page reload on form submission
        // Check if both task and time are provided
        if(time && task){
            const data= {task,time, iscompleted: false,id:Math.random()}
        dispatch({type: "AddTask", payload: data})
        }
        else{
            alert("Please fill in all fields")
        }
        
    }
  return (
    <div style={{display:"flex",justifyContent:"center",alignItems:"center",height:"200px",marginBottom:"10px", paddingBottom: "40px"}}>
        <form action="" style={{display:"flex",width:"35%",flexDirection:"column",gap:"20px",color:"white",textAlign:"center", background:"black", padding:"20px", borderRadius:"10px", marginTop: "20px"}}>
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