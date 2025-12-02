import React from "react";
import TaksCard from "./TaksCard";
import "./TaskForm.css";
import Drop from "./Drop";

function TaskColumns({ section, task , handleDelete, setActivateCard, onDrop}) {
  // console.log(task)
  return (
    <>
   
        <div className="task_cols">
          <section >
            <h2 className="title">{section}</h2>
            <Drop onDrop={()=>onDrop(section, 0)}/>
           {task.map((item,index)=> item.status == section && 
           <React.Fragment key={index}>
           <TaksCard handleDelete={()=>handleDelete(index)} task={item.task} tags={item.tags} index={index} setActivateCard={setActivateCard} /> 
           <Drop onDrop={()=>onDrop(section, index+1)}/>
           </React.Fragment>
           )}
          
          </section>
        </div>
    </>
  );
}

export default TaskColumns;
