import { createSlice, nanoid } from "@reduxjs/toolkit";
import {
  createTodolistTC,
  deleteTodolistTC,
} from "./todolists-slice.ts";

export const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: {} as TasksState,
  },
  selectors: {
    selectTasks: (state) => state.tasks
  },
  reducers: (create) => {
    return {
      deleteTaskAC: create.reducer<{ todolistId: string; taskId: string }>((state, action) => {
        // debugger;
        // current(state);
        const currentTasks = state.tasks[action.payload.todolistId];
        const index = currentTasks.findIndex((task) => task.id !== action.payload.todolistId);
        if (index !== -1) {
          currentTasks.splice(index, 1);
        }
      }),
      createTaskAC: create.preparedReducer(
        (title: string, todolistId: string) => {
          return {
            payload: { id: nanoid(), title, todolistId },
          };
        },
        (state, action) => {
          const { id, title, todolistId } = action.payload;
          state.tasks[todolistId].unshift({ id, title, isDone: false });
        },
      ),
      changeTaskStatusAC: create.reducer<{
        todolistId: string;
        taskId: string;
        isDone: boolean;
      }>((state, action) => {
        const currentTask = state.tasks[action.payload.todolistId].find((task) => {
          return  task.id === action.payload.taskId
        });
        if (currentTask) {
          currentTask.isDone = action.payload.isDone;
        }
      }),
      changeTaskTitleAC: create.reducer<{
        todolistId: string;
        taskId: string;
        title: string;
      }>((state, action) => {
        const currentTask = state.tasks[action.payload.todolistId].find((task) => task.id === action.payload.taskId);
        if (currentTask) {
          currentTask.title = action.payload.title;
        }
      }),
    };
  },
  extraReducers: (builder) => {
    builder
      .addCase(createTodolistTC.fulfilled, (state, action) => {
        state.tasks[action.payload.id] = [];
      })
      .addCase(deleteTodolistTC.fulfilled, (state, action) => {
        delete state.tasks[action.payload.id];
      });
  },
});

export const { selectTasks } = tasksSlice.selectors
export const { deleteTaskAC, changeTaskStatusAC, changeTaskTitleAC, createTaskAC } = tasksSlice.actions;
export const tasksReducer = tasksSlice.reducer;

// export const createTodolistTaskTC = createAsyncThunk(
//   `${todolistSlice.name}/createTodolistTC`,
//   async (args: { title: string }, { rejectWithValue }) => {
//     try {
//       const res = await todolistsApi.createTodolist(args.title);
//       return res.data.data.item;
//     } catch (e) {
//       return rejectWithValue(e);
//     }
//   },
// );

export type Task = {
  id: string;
  title: string;
  isDone: boolean;
};

export type TasksState = Record<string, Task[]>;
