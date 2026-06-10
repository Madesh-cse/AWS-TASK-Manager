import { useEffect,useState } from "react";
import API from "../API/Api";

const TaskList=()=>{

    const [tasks,setTasks]=useState<any[]>([]);

    useEffect(()=>{

        API.get("/tasks")
        .then((res)=>{
            setTasks(res.data);
        });

    },[]);

    const deleteTask=async(id:string)=>{

        await API.delete(`/tasks/${id}`);

        setTasks(tasks.filter(task=>task._id!==id));
    }

    return(
        <div>

            {
                tasks.map((task)=>(
                    <div key={task._id}>

                        <h3>{task.title}</h3>

                        <p>{task.description}</p>

                        <button
                        onClick={()=>deleteTask(task._id)}
                        >
                            Delete
                        </button>

                    </div>
                ))
            }

        </div>
    )
}

export default TaskList;