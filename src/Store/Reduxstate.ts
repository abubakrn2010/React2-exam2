import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: [
    { id: 1, status: 'Active', image: 'https://i.pravatar.cc/150?img=12' },
    { id: 2, status: 'Inactive', image: 'https://i.pravatar.cc/150?img=47' },
    { id: 3, status: 'Active', image: 'https://i.pravatar.cc/150?img=33' }
  ]
}

const CombinedRedux = createSlice({
  name: 'combined',
  initialState,
  reducers: {
    addRedux: (state, action) => {
      state.data.push(action.payload)
    },

    deleteRedux: (state, action) => {
      state.data = state.data.filter((e) => e.id !== action.payload)
    },

    editRedux: (state, action) => {
      state.data = state.data.map((e) => e.id === action.payload.id ? action.payload : e)
    }
  }
})

export const { addRedux, deleteRedux, editRedux } = CombinedRedux.actions

export default CombinedRedux.reducer