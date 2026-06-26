import TaskCard from "./TaskCard";


function TaskList({

tasks,
deleteTask,
toggleComplete,
editTask

}) {


return (

<div>


<h3>
Your Tasks
</h3>


{

tasks.length === 0 ? (

<div className="alert alert-info">

No tasks available

</div>


) : (


tasks.map(task=>(


<TaskCard

key={task.id}

task={task}

deleteTask={deleteTask}

toggleComplete={toggleComplete}

editTask={editTask}


/>


))


)


}


</div>

);


}


export default TaskList;