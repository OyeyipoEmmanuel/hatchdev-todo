import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type AddTodoPayload  = {
    id:number;
    value:string;
    isCompleted:boolean
}


const initialState: AddTodoPayload[] = JSON.parse(localStorage.getItem("todo") || "[]")

const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers:{
        addTodo: (state, action:PayloadAction<AddTodoPayload>)=>{
            const newTodo = action.payload;
            state.push({
                id: newTodo.id,
                value: newTodo.value,
                isCompleted: newTodo.isCompleted
            })
            console.log(newTodo)
            localStorage.setItem("todo", JSON.stringify(state))
            // state.todo.push(action.payload
        },
        setIsCompleted: (state, action: PayloadAction<{id:number, completed:boolean}>)=>{
            // state.isCompleted = action.payload.completed
            const todo = state.find((todo) => todo.id === action.payload.id)
            todo!.isCompleted = action.payload.completed
            localStorage.setItem("todo", JSON.stringify(state))
        },
        removeTodo: (state, action: PayloadAction<number>)=>{
            const newTodo =  state.filter((todo) => todo.id !== action.payload) 
            localStorage.setItem("todo", JSON.stringify(newTodo));

            return newTodo

            
            
        }

    }
})

export const todoActions = todoSlice.actions;

export default todoSlice