import { useState } from "react";


function TaskForm({ addTask }) {


  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");
  const [category,setCategory] = useState("Work");
  const [priority,setPriority] = useState("Medium");
  const [date,setDate] = useState("");



  const handleSubmit = (e)=>{

    e.preventDefault();


    if(!title.trim()){
      return;
    }


    addTask({

      title,
      description,
      category,
      priority,
      date

    });



    setTitle("");
    setDescription("");
    setDate("");

  };




return (

<div className="card p-4 mb-4">


<h3>
Add New Task
</h3>


<form onSubmit={handleSubmit}>


<input

className="form-control mb-2"

placeholder="Task title"

value={title}

onChange={(e)=>setTitle(e.target.value)}

/>



<textarea

className="form-control mb-2"

placeholder="Description"

value={description}

onChange={(e)=>setDescription(e.target.value)}

></textarea>



<select

className="form-control mb-2"

value={category}

onChange={(e)=>setCategory(e.target.value)}

>

<option>Work</option>
<option>Study</option>
<option>Personal</option>
<option>Shopping</option>

</select>




<select

className="form-control mb-2"

value={priority}

onChange={(e)=>setPriority(e.target.value)}

>


<option>Low</option>
<option>Medium</option>
<option>High</option>


</select>




<input

type="date"

className="form-control mb-3"

value={date}

onChange={(e)=>setDate(e.target.value)}

/>




<button className="btn btn-primary">

Add Task

</button>



</form>


</div>

);


}


export default TaskForm;