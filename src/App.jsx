import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Users from './pages/Users'
import UserDetail from './pages/UserDetail'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Users />} />
        <Route path="/users/:id" element={<UserDetail />} />
      </Routes>
    </>
  )
}