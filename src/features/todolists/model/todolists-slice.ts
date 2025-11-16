import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { todolistsApi } from "@/features/todolists/api/todolistsApi.ts";

const initialState = {
  todolists: [] as DomainTodolist[],
};

export const todolistSlice = createSlice({
  name: "todolists",
  initialState: initialState.todolists,
  selectors: {
    selectTodolists: (state) => state,
  },
  reducers: (create) => {
    return {
      // deleteTodolistAC: create.reducer<{ id: string }>((state, action) => {
      //   const index = state.findIndex((todo) => todo.id === action.payload.id);
      //   if (index !== -1) {
      //     state.splice(index, 1);
      //   }
      // }),
      changeTodolistFilterAC: create.reducer<{ id: string; filter: FilterValues }>((state, action) => {
        const index = state.findIndex((todo) => todo.id === action.payload.id);
        if (index !== -1) {
          state[index].filter = action.payload.filter;
        }
      }),
    };
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodolistsTC.fulfilled, (_state, action) => {
        return action.payload.todolists.map((todolist) => ({ ...todolist, filter: "all" }));
      })
      .addCase(deleteTodolistTC.fulfilled, (state, action) => {
        const index = state.findIndex((todo) => todo.id === action.payload.id);
        if (index !== -1) {
          state.splice(index, 1);
        }
        return state;
      })
      .addCase(createTodolistTC.fulfilled, (state, action) => {
        const newTodolist = { ...action.payload, filter: "all" } as DomainTodolist;
        state.push(newTodolist);
        return state;
      })
      .addCase(changeTodolistTitleTC.fulfilled, (state, action) => {
        const index = state.findIndex((todo) => todo.id === action.payload.id);
        if (index !== -1) {
          state[index].title = action.payload.title;
        }
      });

  },
});

export const todolistsReducer = todolistSlice.reducer;
export const { changeTodolistFilterAC } = todolistSlice.actions;
export const { selectTodolists } = todolistSlice.selectors;

export const fetchTodolistsTC = createAsyncThunk(`${todolistSlice.name}/fetchTodolistsTC`, async (_arg, thunkAPI) => {
  const { rejectWithValue } = thunkAPI;
  try {
    const res = await todolistsApi.getTodolists();
    return { todolists: res.data };
  } catch (e) {
    return rejectWithValue(e);
  }
});

export const deleteTodolistTC = createAsyncThunk(
  `${todolistSlice.name}/deleteTodolistTC`,
  async (args: { id: string }, { rejectWithValue }) => {
    try {
      debugger;
      await todolistsApi.deleteTodolist(args.id);
      return args;
    } catch (e) {
      return rejectWithValue(e);
    }
  },
);

export const createTodolistTC = createAsyncThunk(
  `${todolistSlice.name}/createTodolistTC`,
  async (args: { title: string }, { rejectWithValue }) => {
    try {
      const res = await todolistsApi.createTodolist(args.title);
      return res.data.data.item;
    } catch (e) {
      return rejectWithValue(e);
    }
  },
);

export const changeTodolistTitleTC = createAsyncThunk(
  `${todolistSlice.name}/changeTodolistTitleTC`,
  async (args: { id: string; title: string }, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;
    try {
      await todolistsApi.changeTodolistTitle(args);
      return args;
    } catch (e) {
      return rejectWithValue(e);
    }
  },
);

// createTodolistAC: create.preparedReducer(
//   (title: string) => {
//     const newTodolist = { title, id: nanoid(), filter: "all", addedDate: "", order: 0 };
//
//     return { payload: newTodolist as DomainTodolist };
//   },
//   (state, action) => {
//     state.push(action.payload);
//   },
// ),

export type Todolist = {
  id: string;
  title: string;
  addedDate: string;
  order: number;
};

export type FilterValues = "all" | "active" | "completed";

export type DomainTodolist = Todolist & { filter: FilterValues };
