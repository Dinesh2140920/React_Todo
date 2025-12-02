
import { useEffect, useState } from 'react';
import './App.css';
import TaskColumns from './TaskColumns';
import TaskForm from './TaskForm';

const oldTasks= localStorage.getItem('tasks')
function App() {



  const [task, setTasks]= useState(oldTasks ? JSON.parse(oldTasks) : []);
  const [activateCard, setActivateCard]=useState(null);

  const handleDelete= (taskIndex)=>{
     const delTask = task.filter((item, index)=> index !== taskIndex);
     setTasks(delTask);
  }
  // console.log(activateCard);
   const onDrop=(section, position)=>{
    // console.log(`${activateCard} dropped in ${section} at position ${position}`);
    if(activateCard == null || activateCard == undefined) return;
    const dragTomove = task[activateCard];  
    const remainingTasks = task.filter((item, index)=> index !== activateCard);
    remainingTasks.splice(position, 0, {
      ...dragTomove,
      status: section
    })
    setTasks(remainingTasks);
   }
  useEffect(()=>{
     localStorage.setItem('tasks', JSON.stringify(task));
  },[task])
  return (
  <>
  <div>
    <TaskForm setTasks={setTasks}/>
    <div className='app_main'>
    <TaskColumns section='To do' task={task} handleDelete={handleDelete} setActivateCard={setActivateCard} onDrop={onDrop}/>
    <TaskColumns section='Doing' task={task} handleDelete={handleDelete} setActivateCard={setActivateCard} onDrop={onDrop}/>
    <TaskColumns section='Done' task={task} handleDelete={handleDelete} setActivateCard={setActivateCard} onDrop={onDrop}/>
    </div>
    
  </div>
  </>
  );
}

export default App;
