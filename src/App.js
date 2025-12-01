
import { useEffect, useState } from 'react';
import './App.css';
import TaskColumns from './TaskColumns';
import TaskForm from './TaskForm';

const oldTasks= localStorage.getItem('tasks')
function App() {



  const [task, setTasks]= useState(oldTasks ? JSON.parse(oldTasks) : []);

  const handleDelete= (taskIndex)=>{
     const delTask = task.filter((item, index)=> index !== taskIndex);
     setTasks(delTask);
  }
  console.log(task);

  useEffect(()=>{
     localStorage.setItem('tasks', JSON.stringify(task));
  },[task])
  return (
  <>
  <div>
    <TaskForm setTasks={setTasks}/>
    <div className='app_main'>
    <TaskColumns section='To do' task={task} handleDelete={handleDelete}/>
    <TaskColumns section='Doing' task={task} handleDelete={handleDelete}/>
    <TaskColumns section='Done' task={task} handleDelete={handleDelete}/>
    </div>
    
  </div>
  </>
  );
}

export default App;
