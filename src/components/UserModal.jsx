import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { createUser, updateUser } from '../services/api'

export default function UserModal({ user, onClose, onSaved }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')
  const [isActive, setIsActive] = useState(true)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const editing = !!user

  useEffect(() => {
    if (user) {
      setName(user.name)
      setEmail(user.email)
      setRole(user.role)
      setIsActive(user.is_active)
    }
  }, [user])

  const validate = () => {
    const newErrors = {}
    if (!name || name.length < 2) newErrors.name = 'Name must be at least 2 characters'
    if (!email || !email.includes('@')) newErrors.email = 'Valid email is required'
    if (!role) newErrors.role = 'Please select a role'
    return newErrors
  }

  const onSubmit = async () => {
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setLoading(true)
    try {
      if (editing) {
        await updateUser(user.id, { name, email, role, is_active: isActive })
        toast.success('User updated')
      } else {
        await createUser({ name, email, role })
        toast.success('User created')
      }
      onSaved()
    } catch (error) {
      toast.error(error.response?.data?.detail?.[0]?.msg || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={event => event.stopPropagation()}>
        <div className="modal-header">
          <h2>{editing ? 'Edit user' : 'Add new user'}</h2>
          <button className="close-button" onClick={onClose}>✕</button>
        </div>

        <div className="form-group">
          <label>Name</label>
          <input
            value={name}
            onChange={event => setName(event.target.value)}
            placeholder="Jane Smith"
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            value={email}
            onChange={event => setEmail(event.target.value)}
            placeholder="jane@9xmarkets.com"
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

<div className="form-group">
  <label>Role</label>
  <select value={role} onChange={event => setRole(event.target.value)}>
    <option value="">Select a role</option>
    <option value="trader">Trader</option>
    <option value="analyst">Analyst</option>
    <option value="compliance">Compliance</option>
    <option value="developer">Developer</option>
    <option value="intern">Intern</option>
    <option value="admin">Admin</option>
  </select>
  {errors.role && <span className="field-error">{errors.role}</span>}
</div>

        {editing && (
          <div className="form-group">
            <label>Status</label>
            <select value={isActive} onChange={event => setIsActive(event.target.value === 'true')}>
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </div>
        )}

        <div className="modal-footer">
          <button onClick={onClose}>Cancel</button>
          <button className="button-primary" onClick={onSubmit} disabled={loading}>
            {loading ? 'Saving...' : editing ? 'Save changes' : 'Create user'}
          </button>
        </div>
      </div>
    </div>
  )
}