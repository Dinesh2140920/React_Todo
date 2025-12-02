import React, { useState } from 'react'

function Drop({onDrop}) {
  const [drop, setDrop] = useState(false)
  return (
    <div className={drop ? 'Drop_container' : 'hidedrop_container'} 
    onDragEnter={()=>setDrop(true)} 
    onDragLeave={()=>setDrop(false)}
    onDrop={()=>{onDrop()
        setDrop(false)
    }}
    onDragOver={(e)=>e.preventDefault()}
    >Drop here +</div>
  )
}

export default Drop