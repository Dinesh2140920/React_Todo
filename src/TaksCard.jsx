import React from 'react'
import Tags from './Tags'
import './TaskForm.css';

function TaksCard({handleDelete, task, tags}) {
  console.log(tags);
  return (
    <>
<div className='card-details'>
        <p>{task}</p>

         <div>
          {tags.map((tag, index)=>{
            return <Tags tags={tag} key={index}/>
          })}
                {/* 
                 */}
                {/* <Tags tags='Javascript'/>
                <Tags tags='React'/> */}
        <div>
            <button onClick={handleDelete}>Delete</button>
        </div>
    </div>
</div>
    </>
   
  )
}

export default TaksCard