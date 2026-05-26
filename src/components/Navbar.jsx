export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">
          <img src="/9x-logo.png" alt="9X Markets" className="logo-img" />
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