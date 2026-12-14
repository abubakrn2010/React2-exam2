import { configureStore } from '@reduxjs/toolkit'
import todos from './Reduxstate'

export const store = configureStore({
  reducer: {
    users: todos
  }
})

export type RootState = ReturnType<typeof store.getState>
