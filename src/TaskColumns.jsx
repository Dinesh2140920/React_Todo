import React from "react";
import TaksCard from "./TaksCard";
import "./TaskForm.css";

function TaskColumns({ section, task , handleDelete}) {
  console.log(task)
  return (
    <>
   
        <div className="task_cols">
          <section >
            <h2 className="title">{section}</h2>

           {task.map((item,index)=> item.status == section && <TaksCard key={index} handleDelete={()=>handleDelete(index)} task={item.task} tags={item.tags}/> )}
            {/* <TaksCard /> */}
          </section>
        </div>
    </>
  );
}

export default TaskColumns;
