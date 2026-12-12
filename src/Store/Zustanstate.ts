import { create } from 'zustand'

const data = [
  { id: 1, name: 'John Smith', age: 25, email: 'john@gmail.com' },
  { id: 2, name: 'Emma Wilson', age: 22, email: 'emma@gmail.com' },
  { id: 3, name: 'Michael Brown', age: 30, email: 'michael@gmail.com' }
]

export const useCount = create((set) => ({
  count: data,

  addData: (user) => set((state) => ({ count: [...state.count, user] })),

  deletedData: (id) => set((state) => ({ count: state.count.filter((e) => e.id !== id) })),

  editData: (user) => set((state) => ({ count: state.count.map((e) => e.id === user.id ? user : e) }))
}))