import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { getUser, deleteUser } from '../services/api'
import UserModal from '../components/UserModal'
import ConfirmModal from '../components/ConfirmModal'

export default function UserDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  const fetchUser = async () => {
    setLoading(true)
    try {
      const res = await getUser(id)
      setUser(res.data)
    } catch (error) {
      toast.error('Failed to load user')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchUser() }, [id])

const onDelete = async () => {
  try {
    await deleteUser(id)
    toast.success('User deleted')
    navigate('/')
  } catch (error) {
    toast.error('Failed to delete user')
  }
}

const onSaved = () => {
  setModalOpen(false)
  fetchUser()
}

  if (loading) return <div className="loading">Loading...</div>
  if (!user) return null

  return (
    <div className="page">
      <div className="page-header">
        <button className="back-button" onClick={() => navigate('/')}>← Back</button>
        <div className="actions">
          <button className="button-primary" onClick={() => setModalOpen(true)}>Edit</button>
          <button className="danger" onClick={() => setConfirmOpen(true)}>Delete</button>
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-avatar">{user.name.charAt(0).toUpperCase()}</div>
        <h2>{user.name}</h2>
        <p className="subtitle">{user.role}</p>

        <div className="detail-rows">
          <div className="detail-row">
            <span>Email</span>
            <span>{user.email}</span>
          </div>
          <div className="detail-row">
            <span>Status</span>
            <span className={user.is_active ? 'badge-active' : 'badge-inactive'}>
              {user.is_active ? 'Active' : 'Inactive'}
            </span>
          </div>
          <div className="detail-row">
            <span>Member since</span>
            <span>{new Date(user.created_at).toLocaleDateString()}</span>
          </div>
          <div className="detail-row">
            <span>Last updated</span>
            <span>{new Date(user.updated_at).toLocaleDateString()}</span>
          </div>
          <div className="detail-row">
            <span>User ID</span>
            <span>#{user.id}</span>
          </div>
        </div>
      </div>
      {modalOpen && (
  <UserModal
    user={user}
    onClose={() => setModalOpen(false)}
    onSaved={onSaved}
  />
)}
{confirmOpen && (
  <ConfirmModal
    message="This will permanently delete the user."
    onConfirm={onDelete}
    onCancel={() => setConfirmOpen(false)}
  />
)}
    </div>
  )
}