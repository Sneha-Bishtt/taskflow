import { useState } from "react";

import Navbar from "./modules/Navbar";
import Dashboard from "./modules/Dashboard";
import SearchBar from "./modules/SearchBar";
import FilterBar from "./modules/FilterBar";
import TaskForm from "./modules/TaskForm";
import TaskList from "./modules/TaskList";
import useLocalStorage from "./hooks/useLocalStorage";
import "./styles/App.css";


function App() {


  const [tasks, setTasks] = useLocalStorage(
    "tasks",
    []
  );


  const [searchTerm, setSearchTerm] = useState("");

  const [filter, setFilter] = useState("all");

  const [darkMode, setDarkMode] = useState(false);



  // ADD TASK

  const addTask = (task) => {

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        ...task,
        completed: false
      }
    ]);

  };



  // DELETE TASK

  const deleteTask = (id) => {

    setTasks(
      tasks.filter(
        task => task.id !== id
      )
    );

  };



  // COMPLETE TASK

  const toggleComplete = (id) => {

    setTasks(

      tasks.map(task =>

        task.id === id

        ? {
            ...task,
            completed: !task.completed
          }

        : task

      )

    );

  };



  // EDIT TASK

  const editTask = (updatedTask) => {

    setTasks(

      tasks.map(task =>

        task.id === updatedTask.id

        ? updatedTask

        : task

      )

    );

  };




  // SEARCH + FILTER

  const filteredTasks = tasks.filter(task => {


  const searchMatch =
  (task.title || "")
  .toLowerCase()
  .includes(
    searchTerm.toLowerCase()
  );



    if(filter === "completed") {

      return searchMatch && task.completed;

    }



    if(filter === "pending") {

      return searchMatch && !task.completed;

    }



    if(filter === "high") {

      return searchMatch && task.priority === "High";

    }



    return searchMatch;


  });





  return (


    <div className={darkMode ? "dark-mode app" : "app"}>


      <Navbar

        darkMode={darkMode}

        setDarkMode={setDarkMode}

      />



      <div className="container py-4">


        <h1 className="text-center mb-4">

          TaskFlow

        </h1>



        <Dashboard

          tasks={tasks}

        />



        <SearchBar

          searchTerm={searchTerm}

          setSearchTerm={setSearchTerm}

        />



        <FilterBar

          filter={filter}

          setFilter={setFilter}

        />



        <TaskForm

          addTask={addTask}

        />



        <TaskList


          tasks={filteredTasks}


          deleteTask={deleteTask}


          toggleComplete={toggleComplete}


          editTask={editTask}


        />


      </div>



    </div>


  );

}


export default App;