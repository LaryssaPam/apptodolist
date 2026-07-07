import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/tasksSlice';

function AddTask() {
  const [text, setText] = useState("") ;

  const dispatch = useDispatch() ;

  const handleChange = (target:any) => { 
  setText(text)
  }
const saveToStore = () => {
   
  console.log('click', text)
  dispatch(addTask(text))
}
  return (
     <>
          <input
            className="js-todo-input grow border border-gray-300 px-4 py-4 rounded-md"
            placeholder="Add a new task"
            type="text"
            aria-label="Add a new task"

            onChange={textChange=>setText(textChange.target.value)}
           
          />
          <button
            className="js-todo-add-button bg-black text-white px-4 py-2 rounded-md ml-2"
            
            aria-label="Add task"
            onClick={saveToStore}
          >
            Add task
          </button>
        </>
  )
}

export default AddTask