import React, { useState } from 'react'
import './TaskForm.css';
import Tags from './Tags';

function TaskForm({setTasks}) {
    const [taskData, setTaskData] = useState({
        task:'',
        status:'To do',
        tags:[]
    });
    function handlechange(e){
        const {name, value} =e.target;
        setTaskData((prev)=>{
            return{
                ...prev,
                [name]:value,
                
            }
        })
        
    }

    function selectTag(tag){
        if(taskData.tags.some((item)=> item === tag)){
           let filteredTag = taskData.tags.filter((item)=> item !==tag);
           setTaskData((prev)=>{
            return {
                ...prev,
                tags: filteredTag
            }
           })
        }
        else{
            setTaskData((prev)=>{
                return{
                    ...prev,
                    tags: [...prev.tags, tag]
                }
            })
        }
        
    }

    function selected(tag){
        return taskData.tags.some((item)=> item == tag)
    }

    function handlesubmit(e){
        e.preventDefault();
       setTasks((prev)=>{
        return [...prev, taskData]
       })
       setTaskData({
        task:'',
        status:'To do',
        tags:[]
    })
    }
   
  return (
    <div className='form-container'> 
            <form >
                <input type='text' placeholder='Enter your task' name='task' className='task_input' onChange={handlechange} value={taskData.task}/>
            </form>
        <div className='btns'>

            <div>
                <Tags tags='HTML'selectTag={selectTag} selected={selected('HTML')} />
                <Tags tags='CSS' selectTag={selectTag} selected={selected('CSS')}/>
                <Tags tags='Javascript' selectTag={selectTag} selected={selected('Javascript')}/>
                <Tags tags='React' selectTag={selectTag} selected={selected('React')}/>
            </div>
            <div >
                <select className='tags' name='status' onChange={handlechange} value={taskData.status}>
                    <option>To do</option>
                    <option>Doing</option>
                    <option>Done</option>
                </select>
                <button className='tags' type='submit' onClick={handlesubmit}>+ Add task</button>
            </div>
        </div>
    </div>
  )
}

export default TaskForm