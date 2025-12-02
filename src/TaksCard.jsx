import React, { useState } from 'react'
import Tags from './Tags'
import './TaskForm.css';

function TaksCard({handleDelete, task, tags, index, setActivateCard, onDrop}) {

  
  // console.log(tags);
  return (
    <>
<div className='card-details' draggable 
onDragStart={()=>setActivateCard(index)} 
onDragEnd={()=>setActivateCard(null)}


>
        <p>{task}</p>

         <div>
          {tags.map((tag, index)=>{
            return <Tags tags={tag} key={index}/>
          })}
        <div>
            <button onClick={handleDelete}>Delete</button>
        </div>
    </div>
</div>
    </>
   
  )
}

export default TaksCard