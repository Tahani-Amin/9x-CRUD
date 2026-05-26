export default function StatsBar({ users }) {
  const total = users.length
  const active = users.filter(user => user.is_active).length
  const inactive = users.filter(user => !user.is_active).length

  return (
    <div className="stats-bar">
      <div className="stat-card">
        <span className="stat-label">Total users</span>
        <span className="stat-value">{total}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Active</span>
        <span className="stat-value active">{active}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Inactive</span>
        <span className="stat-value inactive">{inactive}</span>
      </div>
    </div>
  )
}