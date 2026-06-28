import { Button, Card, message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login: setAuth } = useAuthStore()

  const handleAutoLogin = () => {
    const mockUser = {
      id: 'user-1',
      username: 'admin',
      email: 'admin@example.com',
      role: 'admin' as const,
      status: 'active' as const,
      createdAt: '2024-01-01T00:00:00.000Z',
      lastLogin: new Date().toISOString(),
    }
    
    const mockToken = 'mock-token-' + Date.now()
    
    setAuth(mockToken, mockUser)
    message.success('自动登录成功')
    navigate('/admin/content')
  }

  return (
    <div className="login-container">
      <Card className="login-box">
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h1 style={{ fontSize: 28, fontWeight: 'bold', color: '#1890ff' }}>
            万方有度内容管理系统
          </h1>
          <p style={{ color: '#999', marginTop: 8 }}>演示模式 - 自动登录</p>
        </div>
        
        <Button
          type="primary"
          size="large"
          block
          onClick={handleAutoLogin}
          style={{ height: 50, fontSize: 16 }}
        >
          进入系统（自动登录）
        </Button>
        
        <div style={{ textAlign: 'center', color: '#999', fontSize: 12, marginTop: 24 }}>
          <p>点击按钮将以管理员身份自动登录</p>
          <p style={{ marginTop: 8 }}>模拟用户: admin</p>
        </div>
      </Card>
    </div>
  )
}
