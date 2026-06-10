import AddTask from "../Components/AddTasks";
import TaskList from "../Components/TaskList";

const Dashboard=()=>{

    return(
        <div>
            <h1>
                Task Manager
            </h1>
            <AddTask/>
            <TaskList/>
        </div>
    )
}

export default Dashboard;