import React from 'react';
import './TaskForm.css';

function Tags({tags, selectTag, selected}) {

  const tagStyle={
    HTML:{  backgroundColor:'orange'},
    CSS:{  backgroundColor:'orange'},
    Javascript:{  backgroundColor:'orange'},
    React:{  backgroundColor:'orange'},
    default:{backgroundColor:'lightgrey'}
  }
  return (
        <button className='tags' onClick={()=>selectTag(tags)} style={selected ? tagStyle[tags] : tagStyle['default']}>{tags}</button>
  )
}

export default Tags