import { Row, Col, Card, Typography, Button, Space } from 'antd'
import { PlayCircleOutlined, RightOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getProjectCases } from '@/api/home'
import './styles.css'
import {ProjectsSummary} from "@/types";

const { Title, Paragraph } = Typography

export default function HomePage() {
  const navigate = useNavigate()

  const { data: projects, isLoading} = useQuery<ProjectsSummary[], Error>({
    // 唯一缓存键
    queryKey: ['projectCases'],
    // 调用封装好的接口
    queryFn: getProjectCases,
  })

  // console.log("projects: ", projects)

  const handleLogin = () => {
    navigate('/login')
  }

  return (
    <div className="home-page">
      {/* 顶部导航 */}
      <header className="home-header">
        <div className="header-content">
          <div className="logo">
            <h1>万方有度科技公司</h1>
          </div>
          <nav className="nav-menu">
            <Space size="large">
              <a href="#home">首页</a>
              <a href="#projects">项目案例</a>
              <a href="#about">关于我们</a>
              <Button type="primary" onClick={handleLogin}>
                管理后台
              </Button>
            </Space>
          </nav>
        </div>
      </header>

      {/* Hero 区域 */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <h1 className="hero-title">万方有度科技公司</h1>
          <p className="hero-subtitle">
            专注于技术创新，为客户提供优质的产品和服务
          </p>
          <Space size="large" className="hero-actions">
            <Button type="primary" size="large" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              查看案例
            </Button>
            <Button size="large" onClick={handleLogin}>
              了解更多
            </Button>
          </Space>
        </div>
        <div className="hero-overlay"></div>
      </section>

      {/* 项目案例展示 */}
      <section className="projects-section" id="projects">
        <div className="section-container">
          <div className="section-header">
            <Title level={2}>精选项目案例</Title>
            <Paragraph className="section-subtitle">
              我们致力于为客户提供创新的解决方案，以下是我们的部分优秀案例
            </Paragraph>
          </div>

          {isLoading ? (
            <Row gutter={[32, 32]}>
              {[1, 2, 3].map((i) => (
                <Col xs={24} md={12} lg={8} key={i}>
                  <Card loading />
                </Col>
              ))}
            </Row>
          ) : (
            <Row gutter={[32, 32]}>
              {projects?.map((project) => (
                <Col xs={24} md={12} lg={8} key={project?.id??0}>
                  <Card
                    hoverable
                    className="project-card"
                    cover={
                      // project.type === 'video' ? (
                      project.video_url !== null ? (
                        <div className="video-container">
                          <video
                            className="project-video"
                            poster={project.cover_image}
                            controls
                          >
                            <source src={project.video_url} type="video/mp4" />
                            您的浏览器不支持视频播放
                          </video>
                          <div className="video-overlay">
                            <PlayCircleOutlined className="play-icon" />
                          </div>
                        </div>
                      ) : (
                        <div className="image-container">
                          <img
                            alt={project.title}
                            src={project.cover_image}
                            className="project-image"
                          />
                        </div>
                      )
                    }
                  >
                    <Card.Meta
                      title={
                        <div className="card-title">
                          <span>{project.title}</span>
                          <span className="project-tag">{project.category}</span>
                        </div>
                      }
                      description={
                        <div className="card-description">
                          <Paragraph ellipsis={{ rows: 3 }}>
                            {project.description}
                          </Paragraph>
                          <div className="project-meta">
                            <span className="meta-item">
                              <strong>技术栈：</strong>
                              {Array.isArray(project?.technologies)
                                  ? project.technologies.join(', ')
                                  : '暂无介绍'}
                            </span>
                            <span className="meta-item">
                              <strong>完成时间：</strong>
                              {project.completedDate}
                            </span>
                          </div>
                          <Button
                            type="link"
                            className="view-detail"
                            icon={<RightOutlined />}
                          >
                            查看详情
                          </Button>
                        </div>
                      }
                    />
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </div>
      </section>

      {/* 关于我们 */}
      <section className="about-section" id="about">
        <div className="section-container">
          <Row gutter={[48, 48]} align="middle">
            <Col xs={24} lg={12}>
              <div className="about-image">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
                  alt="关于我们"
                />
              </div>
            </Col>
            <Col xs={24} lg={12}>
              <div className="about-content">
                <Title level={2}>关于我们</Title>
                <Paragraph className="about-text">
                  我们是一家专注于技术创新的科技公司，成立于2018年。公司始终坚持以技术为核心，以客户为中心的发展理念。
                </Paragraph>
                <Paragraph className="about-text">
                  团队由150多名专业人才组成，涵盖产品设计、技术研发、市场运营等多个领域。我们致力于为客户提供优质的产品和服务，帮助企业实现数字化转型。
                </Paragraph>
                <div className="stats-grid">
                  <div className="stat-item">
                    <div className="stat-number">150+</div>
                    <div className="stat-label">团队成员</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">200+</div>
                    <div className="stat-label">成功案例</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">98%</div>
                    <div className="stat-label">客户满意度</div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="home-footer">
        <div className="footer-content">
          <Row gutter={[32, 32]}>
            <Col xs={24} md={8}>
              <h3>万方有度科技公司</h3>
              <p>专注于技术创新，为客户提供优质的产品和服务</p>
            </Col>
            <Col xs={24} md={8}>
              <h4>联系我们</h4>
              <p>电话: 010-12345678</p>
              <p>邮箱: contact@example.com</p>
              <p>地址: 北京市朝阳区科技园区</p>
            </Col>
            <Col xs={24} md={8}>
              <h4>快速链接</h4>
              <p><a href="#home">首页</a></p>
              <p><a href="#projects">项目案例</a></p>
              <p><a href="#about">关于我们</a></p>
            </Col>
          </Row>
          <div className="footer-bottom">
            <p>© 2024 万方有度科技公司. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
