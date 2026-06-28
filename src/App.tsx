import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { message } from 'antd'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/Home'
import LoginPage from './pages/Login'
import Dashboard from './pages/Dashboard'
import ContentList from './pages/Content/ContentList'
import ContentEdit from './pages/Content/ContentEdit'
import UserList from './pages/User/UserList'
import CompanyInfo from './pages/Company/CompanyInfo'
import CategoryList from './pages/Category/CategoryList'
import { useAuthStore } from './store/authStore'

function App() {
  const { isAuthenticated, checkAuth } = useAuthStore()

  useEffect(() => {
    checkAuth()
    message.config({
      top: 80,
      duration: 2,
      maxCount: 3,
    })
  }, [checkAuth])

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/admin"
        element={
          isAuthenticated ? <MainLayout /> : <Navigate to="/login" replace />
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="content">
          <Route index element={<ContentList />} />
          <Route path="new" element={<ContentEdit />} />
          <Route path="edit/:id" element={<ContentEdit />} />
        </Route>
        <Route path="users" element={<UserList />} />
        <Route path="company" element={<CompanyInfo />} />
        <Route path="categories" element={<CategoryList />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
