function TaskCard({

task,
deleteTask,
toggleComplete

}) {



return (


<div className="card p-3 mb-3 task-card">


<div className="d-flex justify-content-between">


<h4

className={
task.completed
? "text-decoration-line-through"
: ""
}

>

{task.title}

</h4>



<span

className={`badge ${
task.priority==="High"
?
"bg-danger"
:
task.priority==="Medium"
?
"bg-warning"
:
"bg-success"
}`}

>

{task.priority}

</span>



</div>




<p>

{task.description}

</p>



<p>

Category:
<b>{task.category}</b>

</p>




<p>

Due:

{task.date || "No date"}

</p>




<div>


<button

className="btn btn-success me-2"

onClick={()=>toggleComplete(task.id)}

>

{

task.completed
?
"Undo"
:
"Complete"

}


</button>





<button

className="btn btn-danger"

onClick={()=>deleteTask(task.id)}

>

Delete

</button>


</div>



</div>


);


}


export default TaskCard;