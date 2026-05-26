export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">
          <span className="logo-badge">9X</span>
          <span className="logo-text">Markets</span>
          <span className="logo-divider">/</span>
          <span className="logo-section">User Management</span>
        </div>
        <div className="navbar-right">
          <span className="nav-tag">Admin Panel</span>
        </div>
      </div>
    </nav>
  )
}