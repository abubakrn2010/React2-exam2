
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useAtom } from 'jotai'

import { useCount } from './Store/Zustanstate'
import { Data, addUser, deleteUser, editUser } from './Store/Jotaistate'
import { type RootState } from './Store/StateR'
import { addRedux, deleteRedux, editRedux } from './Store/Reduxstate'

const Combined = () => {
  const count = useCount((state) => state.count)
  const addData = useCount((state) => state.addData)
  const deletedData = useCount((state) => state.deletedData)
  const editData = useCount((state) => state.editData)

  const [datas] = useAtom(Data)
  const [,addExtra] = useAtom(addUser)
  const [,deleteExtra] = useAtom(deleteUser)
  const [,editExtra] = useAtom(editUser)

  const reduxData = useSelector((store: RootState) => store.users.data)
  const dispatch = useDispatch()

  const [openAddModal, setOpenAddModal] = useState(false)
  const [openEditModal, setOpenEditModal] = useState(false)
  const [idx, setIdx] = useState(0)

  const [nameinp, setnameinp] = useState('')
  const [ageinp, setageinp] = useState('')
  const [emailinp, setemailinp] = useState('')
  const [phoneinp, setphoneinp] = useState('')
  const [cityinp, setcityinp] = useState('')
  const [statusinp, setstatusinp] = useState('Active')
  const [imageinp, setimageinp] = useState('')

  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  const alldata = count.map((el) => {
    const all2 = datas.find((e) => e.id === el.id)
    const all3 = reduxData.find((e) => e.id === el.id)

    return { ...el, ...all2, ...all3 }
  })

  const handleAdd = (e: any) => {
    e.preventDefault()

    const id = Date.now()

    const newUser = {
      id: id,
      name: e.target.name.value,
      age: e.target.age.value,
      email: e.target.email.value,
       phone: e.target.phone.value,
      city: e.target.city.value,
      status: e.target.status.value,
      image: e.target.image.value
    }

    addData(newUser)
    addExtra(newUser)
    dispatch(addRedux(newUser))

    setOpenAddModal(false)
    e.target.reset()
  }

  const handleEdit = (user: any) => {
    setIdx(user.id)
    setnameinp(user.name)
    setageinp(user.age)
    setemailinp(user.email)
    setphoneinp(user.phone)
    setcityinp(user.city)
    setstatusinp(user.status)
    setimageinp(user.image)

    setOpenEditModal(true)
  }

  const handleSave = (e: any) => {
    e.preventDefault()

    const newUser = {
      id: idx,
      name: e.target.name.value,
      age: e.target.age.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      city: e.target.city.value,
        status: e.target.status.value,
      image: e.target.image.value
    }


    editData(newUser)
    editExtra(newUser)
    dispatch(editRedux(newUser))

    setOpenEditModal(false)
  }

  const handleDelete = (id: number) => {
    deletedData(id)
    deleteExtra(id)
    dispatch(deleteRedux(id))
  }

  return (
  <div className="min-h-screen p-6">
    <h1 className="mb-5 text-2xl font-bold">Redux + Zustand + Jotai CRUD</h1>

    <div className="mb-5 flex flex-wrap gap-3">
  <button onClick={() => setOpenAddModal(true)} className="rounded bg-green-600 px-5 py-2 text-white">
    Add User
  </button>
  <input  placeholder="Search"  value={search}  onChange={(e) => setSearch(e.target.value)}  className="rounded border p-2"/>

  <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="rounded border p-2">
    <option value="All">All Status</option>
    <option value="Active">Active</option>
    <option value="Inactive">Inactive</option>
  </select>
    </div>

    <div className="overflow-x-auto">
  <table className="w-full border text-left">
    <thead className="bg-gray-200">
  <tr>
    <th className="border p-3">Image</th>
    <th className="border p-3">Name</th>
    <th className="border p-3">Age</th>
    <th className="border p-3">Email</th>
    <th className="border p-3">Phone</th>
    <th className="border p-3">City</th>
    <th className="border p-3">Status</th>
    <th className="border p-3">Actions</th>
  </tr>
    </thead>

    <tbody>
  {alldata.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()))
    .filter((e) => filterStatus === 'All' || e.status === filterStatus)
    .map((e) => (
  <tr key={e.id}>
    <td className="border p-3">
  <img src={e.image} alt={e.name} className="h-12 w-12 rounded-full" />
    </td>
    <td className="border p-3">{e.name}</td>
    <td className="border p-3">{e.age}</td>
    <td className="border p-3">{e.email}</td>
    <td className="border p-3">{e.phone}</td>
    <td className="border p-3">{e.city}</td>
    <td className="border p-3">{e.status}</td>
    <td className="border p-3">
  <div className="flex gap-2">
    <button onClick={() => handleEdit(e)} className="rounded bg-blue-500 px-3 py-1 text-white">
  Edit
    </button>

    <button onClick={() => handleDelete(e.id)} className="rounded bg-red-500 px-3 py-1 text-white">
  Delete
    </button>
  </div>
    </td>
  </tr>
    ))}
    </tbody>
  </table>
    </div>

    {openAddModal && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
    <form onSubmit={handleAdd} className="grid w-full max-w-md gap-3 rounded bg-white p-6">
  <h2 className="text-xl font-bold">Add User</h2>

  <input name="name" placeholder="Name" required className="rounded border p-2" />
  <input name="age" type="number" placeholder="Age" required className="rounded border p-2" />
  <input name="email" type="email" placeholder="Email" required className="rounded border p-2" />
  <input name="phone" placeholder="Phone" required className="rounded border p-2" />
  <input name="city" placeholder="City" required className="rounded border p-2" />

  <select name="status" className="rounded border p-2">
    <option value="Active">Active</option>
    <option value="Inactive">Inactive</option>
  </select>

  <input name="image" placeholder="Image URL" className="rounded border p-2" />

  <div className="flex gap-2">
    <button type="submit" className="rounded bg-green-600 px-4 py-2 text-white">
  Add
    </button>
    <button type="button" onClick={() => setOpenAddModal(false)} className="rounded bg-gray-400 px-4 py-2 text-white">
  Cancel
    </button>
  </div>
    </form>
  </div>
    )}

    {openEditModal && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
    <form onSubmit={handleSave} className="grid w-full max-w-md gap-3 rounded bg-white p-6">
  <h2 className="text-xl font-bold">Edit User</h2>

  <input name="name" defaultValue={nameinp} required className="rounded border p-2" />
  <input name="age" type="number" defaultValue={ageinp} required className="rounded border p-2" />
  <input name="email" type="email" defaultValue={emailinp} required className="rounded border p-2" />
  <input name="phone" defaultValue={phoneinp} required className="rounded border p-2" />
  <input name="city" defaultValue={cityinp} required className="rounded border p-2" />

  <select name="status" defaultValue={statusinp} className="rounded border p-2">
    <option value="Active">Active</option>
    <option value="Inactive">Inactive</option>
  </select>

  <input name="image" defaultValue={imageinp} placeholder="Image URL" className="rounded border p-2" />

  <div className="flex gap-2">
    <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white">
  Save
    </button>
    <button type="button" onClick={() => setOpenEditModal(false)} className="rounded bg-gray-400 px-4 py-2 text-white">
  Cancel
    </button>
  </div>
    </form>
  </div>
    )}
    </div>
  )
}



export default Combined
