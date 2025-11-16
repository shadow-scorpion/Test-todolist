import { configureStore } from "@reduxjs/toolkit"
import { appReducer, appSlice } from "./app-slice.ts";
import { tasksReducer, tasksSlice } from "@/features/todolists/model/tasks-slice.ts";
import { todolistSlice, todolistsReducer } from "@/features/todolists/model/todolists-slice.ts";

// создание store
export const store = configureStore({
  reducer: {
    [todolistSlice.name]: todolistsReducer,
    [tasksSlice.name]: tasksReducer,
    [appSlice.name]: appReducer,
  }
})

// автоматическое определение типа метода dispatch
export type AppDispatch = typeof store.dispatch

// для возможности обращения к store в консоли браузера
// @ts-ignore
window.store = store
