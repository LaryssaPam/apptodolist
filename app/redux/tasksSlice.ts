
import { createSlice, nanoid, PayloadAction } from '@reduxjs/toolkit'
import AddTask from '../component/addTask';



// Define a type for the slice state
 export interface Task {// la tache
  id: string
  title: string;
  completed : boolean ;

}
interface Tasks { // Les taches

items : Task[
  
]// tableau de tache
  }


//

// Define the initial state using that type
const initialState: Tasks = {
 items : [{id:'12345ab',title:'Faire le repas', completed:false},
          {id:'35ab',title:'Faire le bien', completed:false},
         
 ]
}

export const tasksSlice = createSlice({
  name: 'tasks',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    // Ajouter une tache
    addTask:(state, actions:PayloadAction<string> ) => {
      console.log("actions" , actions.payload)

      const newTask:Task = {id: nanoid() , title: actions.payload , completed:false}

      console.log("newTask" , newTask)
      
    },

 
  // Modifier une tache 
  toogleTask:()=>{

  },
  removeTask: ()=>{},
}
 },
)

export const { addTask, toogleTask, removeTask } = tasksSlice.actions



export default tasksSlice.reducer