import { list } from "postcss";
import { useState } from "react"

function Button() {
    const [tasks, setTasks] = useState(["Eat Breakfast", "Go to Walking"]);
    const [newTask, setNewTask] = useState([])

    function handleInp(e) {
        setNewTask(e.target.value)
    }

    function addTask(e) {
        if(newTask.trim() !==""){

             setTasks(t=>[...t, newTask])
        setNewTask("")
        }
       

    }
    function delTask(index) {
        const updatedTask = tasks.filter((_, i)=> i!==index);
        setTasks(updatedTask)

    }

    function moveup(index) {
        if(index>0){

            const updatedTask = [...tasks];
        [updatedTask[index], updatedTask[index-1]]= [updatedTask[index-1],updatedTask[index]]
        setTasks(updatedTask);
        }

        

    }

    function moveDown(index) {
        if(index< tasks.length-1){

            const updatedTask = [...tasks];
        [updatedTask[index], updatedTask[index+1]] = [updatedTask[index+1],updatedTask[index]]
        setTasks(updatedTask)
        }

        
    }


    return (
        <>
            <div className="text-center  m-5">
                <h1 className="text-4xl font-bold">To-Do-List</h1>

                <div>
                    <input className="p-3 mt-4 text-black bg-white h-10 w-1/3 rounded" type="text" placeholder="Enter a task..." value={newTask} onChange={handleInp} />
                    <button className="bg-green-600 h-10 w-16 rounded ml-2" onClick={addTask}>Add</button>
                </div>


            </div>


            <ol className="flex flex-col items-center text-center mt-3">
                {tasks.map((task, index) => (
                    <li
                        className="h-12 text-black w-1/2 bg-slate-300 m-1 flex items-center justify-center rounded"
                        key={index}
                    >
                        <span className="bg-slate-300">{task}</span>
                        <button
                            className="bg-red-500 ml-5 px-2 py-1 rounded"
                            onClick={() => delTask(index)}
                        >
                            Delete
                        </button>
                        <button
                            className="bg-green-400 ml-4 px-2 py-1 rounded"
                            onClick={() => moveup(index)}
                        >
                            ☝️
                        </button>
                        <button
                            className="bg-green-400 ml-3 px-2 py-1 rounded"
                            onClick={() => moveDown(index)}
                        >
                            👇
                        </button>
                    </li>
                ))}
            </ol>


        </>
    )
}

export default Button