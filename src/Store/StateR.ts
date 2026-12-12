import { configureStore } from '@reduxjs/toolkit'
import CombinedRedux from './Reduxstate'

export const store = configureStore({
  reducer: {
    users: CombinedRedux
  }
})

export type RootState = ReturnType<typeof store.getState>