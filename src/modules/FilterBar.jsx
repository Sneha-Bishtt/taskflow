function FilterBar({
 filter,
 setFilter
}) {


return (

<div className="mb-3">


<button

className="btn btn-primary me-2"

onClick={()=>setFilter("all")}

>

All

</button>



<button

className="btn btn-success me-2"

onClick={()=>setFilter("completed")}

>

Completed

</button>




<button

className="btn btn-warning me-2"

onClick={()=>setFilter("pending")}

>

Pending

</button>



<button

className="btn btn-danger"

onClick={()=>setFilter("high")}

>

High Priority

</button>


</div>

);


}


export default FilterBar;