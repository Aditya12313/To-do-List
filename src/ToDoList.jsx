
import { useState } from "react"
function ToDoList(){
    const [tasks,setTasks]=useState([]);
    const [newTask,setNewTask]=useState("");
    function handleInputChange(event){
        setNewTask(event.target.value)
    }
    function AddTask(){
        if(newTask.trim()!==""){
             setTasks(t=>[...t,newTask]);
            setNewTask("");
        }
           
    }
    function DeleteTask(index){
        const updatedTasks=tasks.filter((_,i)=> i!==index)
        setTasks(updatedTasks);
    }    function moveTaskup(index){
        if(index>0){
            const updatedTasks=[...tasks];
            [updatedTasks[index],updatedTasks[index-1]]=[updatedTasks[index-1],updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }
    function moveTaskdown(index){
             if(index<tasks.length && index+1!=tasks.length){
            const updatedTasks=[...tasks];

            [updatedTasks[index],updatedTasks[index+1]]=[updatedTasks[index+1],updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }
    return(
        <div className="To-do-List">
                <h1>To Do List</h1>
                <div>
                    <input 
                    type="text"
                     className="outline-none py-1 px-4 w-40 bg-white border border-black-500  "
                     placeholder="Enter a task ..."
                     value={newTask}
                     onChange={handleInputChange}
                     onKeyDown={(e)=>{
                        if(e.key==="Enter"){
                            AddTask();
                        }
                     }}
                     />
                     <button className="Add-button"
                        onClick={AddTask}>
                        Add
                     </button>
                </div>
                <ol className="list-decimal ml-5">
                    {tasks.map((task,index)=>
                            <li key={index}>
                                <span className="text">{task}</span>
                                <button className="delete-button"
                                onClick={()=>DeleteTask(index)}>Delete
                               </button> 
                                <button className="move-button"
                                onClick={()=>moveTaskup(index)}>👆</button>
                                <button className="move-button"
                                onClick={()=>moveTaskdown(index)}>👇</button>
                            </li>
                        )}
                </ol>

        </div>
    );
}
export default ToDoList