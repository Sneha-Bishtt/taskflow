function Dashboard({ tasks }) {


  const total = tasks.length;


  const completed =
    tasks.filter(
      task => task.completed
    ).length;


  const pending = total - completed;



  return (

    <div className="row mb-4">


      <div className="col-md-4">

        <div className="card dashboard-card">

          <h4>Total Tasks</h4>

          <h2>{total}</h2>

        </div>

      </div>



      <div className="col-md-4">

        <div className="card dashboard-card">

          <h4>Completed</h4>

          <h2>{completed}</h2>

        </div>

      </div>



      <div className="col-md-4">

        <div className="card dashboard-card">

          <h4>Pending</h4>

          <h2>{pending}</h2>

        </div>

      </div>


    </div>

  );
}


export default Dashboard;