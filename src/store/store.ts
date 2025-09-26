import { configureStore } from "@reduxjs/toolkit";
import todoSlice from "./todoslice";

const store = configureStore({
    reducer: {
        todoSlice: todoSlice.reducer
    }
})

export default store