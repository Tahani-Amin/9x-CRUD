import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { getUsers, deleteUser } from '../services/api'
import UserModal from '../components/UserModal'
import StatsBar from '../components/StatsBar'
import SkeletonRow from '../components/SkeletonRow'
import ConfirmModal from '../components/ConfirmModal'

export default function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [page, setPage] = useState(0)
  const limit = 10
  const navigate = useNavigate()
  const [filter, setFilter] = useState('all')
  const [confirmId, setConfirmId] = useState(null)

const fetchUsers = async (query = '', currentPage = 0, activeFilter = filter) => {
  setLoading(true)
  try {
    const params = {
      search: query || undefined,
      limit,
      offset: currentPage * limit
    }
    if (activeFilter === 'active') params.is_active = true
    if (activeFilter === 'inactive') params.is_active = false
    const res = await getUsers(params)
    setUsers(res.data)
  } catch (error) {
    toast.error('Failed to load users')
  } finally {
    setLoading(false)
  }
}
const handleFilter = (value) => {
  setFilter(value)
  setPage(0)
  fetchUsers(search, 0, value)
}

  useEffect(() => { fetchUsers() }, [])

  useEffect(() => {
    const timeout = setTimeout(() => {
      setPage(0)
      fetchUsers(search, 0)
    }, 400)
    return () => clearTimeout(timeout)
  }, [search])

const onDelete = async () => {
  try {
    await deleteUser(confirmId)
    toast.success('User deleted')
    setConfirmId(null)
    fetchUsers(search, page, filter)
  } catch (error) {
    toast.error('Failed to delete user')
  }
}

const askDelete = (id) => setConfirmId(id)

  const openCreate = () => { setSelected(null); setModalOpen(true) }
  const openEdit = (user) => { setSelected(user); setModalOpen(true) }
  const onSaved = () => { setModalOpen(false); fetchUsers(search) }

  const goNext = () => {
    const next = page + 1
    setPage(next)
    fetchUsers(search, next)
  }

  const goPrev = () => {
    const prev = page - 1
    setPage(prev)
    fetchUsers(search, prev)
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>User Management</h1>
          <p className="subtitle">Manage platform users</p>
        </div>
        <button className="button-primary" onClick={openCreate}>+ Add user</button>
      </div>

      <StatsBar users={users} />

<div className="toolbar">
  <input
    className="search"
    placeholder="Search by name, email, role..."
    value={search}
    onChange={event => setSearch(event.target.value)}
  />
  <div className="filter-tabs">
    <button
      className={filter === 'all' ? 'filter-tab active' : 'filter-tab'}
      onClick={() => handleFilter('all')}
    >
      All
    </button>
    <button
      className={filter === 'active' ? 'filter-tab active' : 'filter-tab'}
      onClick={() => handleFilter('active')}
    >
      Active
    </button>
    <button
      className={filter === 'inactive' ? 'filter-tab active' : 'filter-tab'}
      onClick={() => handleFilter('inactive')}
    >
      Inactive
    </button>
  </div>
</div>

      {loading ? (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {[...Array(5)].map((_, index) => (
              <SkeletonRow key={index} />
            ))}
          </tbody>
        </table>
      ) : users.length === 0 ? (
        <div className="empty">No users found</div>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <span className={user.is_active ? 'badge-active' : 'badge-inactive'}>
                      {user.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="actions">
                    <button onClick={() => navigate(`/users/${user.id}`)}>View</button>
                    <button onClick={() => openEdit(user)}>Edit</button>
                    <button className="danger" onClick={() => askDelete(user.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="pagination">
            <button
              className="page-button"
              onClick={goPrev}
              disabled={page === 0}
            >
              ← Prev
            </button>
            <span className="page-info">Page {page + 1}</span>
            <button
              className="page-button"
              onClick={goNext}
              disabled={users.length < limit}
            >
              Next →
            </button>
          </div>
        </>
      )}

      {modalOpen && (
        <UserModal
          user={selected}
          onClose={() => setModalOpen(false)}
          onSaved={onSaved}
        />
      )}
      {confirmId && (
  <ConfirmModal
    message="This will permanently delete the user."
    onConfirm={onDelete}
    onCancel={() => setConfirmId(null)}
  />
)}
    </div>
  )
}