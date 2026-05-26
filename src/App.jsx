import { Routes, Route } from 'react-router-dom'
import Users from './pages/Users'
import UserDetail from './pages/UserDetail'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Users />} />
      <Route path="/users/:id" element={<UserDetail />} />
    </Routes>
  )
}