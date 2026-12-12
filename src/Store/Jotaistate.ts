import { atom } from 'jotai'



export const Data = atom([
  { id: 1, phone: '+992 900 111 222', city: 'Dushanbe' },
  { id: 2, phone: '+992 900 333 444', city: 'Khujand' },
  { id: 3, phone: '+992 900 555 666', city: 'Kulob' }
])

export const addUser = atom(null, (get, set, user) => {
  set(Data, [...get(Data), user])
})

export const deleteUser = atom(null, (get, set, id: number) => {
  set(Data, get(Data).filter((e) => e.id !== id))
})

export const editUser = atom(null, (get, set, user) => {
  set(Data, get(Data).map((e) => e.id === user.id ? user : e))
})