import React from 'react'
import { Task } from '../redux/tasksSlice'

function ItemTask({task}:{task:Task}) {

  return (
     <li className="flex justify-between gap-x-6 py-5">
            <div className="flex min-w-0 gap-x-4">
             
              <div className="min-w-0 flex-auto">
                <p className="text-sm/6 font-semibold text-white">{task.title}</p>
                <p className="mt-1 truncate text-xs/5 text-gray-400"></p>
              </div>
            </div>
            
          </li>
  )
}

export default ItemTask