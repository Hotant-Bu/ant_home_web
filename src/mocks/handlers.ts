import { http, HttpResponse } from 'msw'
import { mockData } from './data'

export const handlers = [
  http.post('/api/auth/login', async ({ request }) => {
    const body = await request.json() as any
    console.log("/api/auth/login result: ", body)
    const { username, password } = body

    if (username === 'admin' && password === 'admin123') {
      return HttpResponse.json({
        code: 200,
        message: '登录成功',
        data: {
          token: 'mock-token-' + Date.now(),
          user: mockData.users[0],
        },
      })
    }

    return HttpResponse.json(
      {
        code: 401,
        message: '用户名或密码错误',
        data: null,
      },
      { status: 401 }
    )
  }),

  http.post('/api/auth/logout', () => {
    return HttpResponse.json({
      code: 200,
      message: '退出成功',
      data: null,
    })
  }),

  http.get('/api/dashboard/stats', () => {
    return HttpResponse.json({
      code: 200,
      message: '成功',
      data: mockData.dashboardStats,
    })
  }),

  // http.get('/api/home/projects', () => {
  http.get('/api/projects', () => {
    return HttpResponse.json({
      code: 200,
      message: '成功',
      data: mockData.projectCases,
    })
  }),

  http.get('/api/content', ({ request }) => {
    const url = new URL(request.url)
    const page = parseInt(url.searchParams.get('page') || '1')
    const pageSize = parseInt(url.searchParams.get('pageSize') || '10')
    
    const start = (page - 1) * pageSize
    const end = start + pageSize
    const list = mockData.contents.slice(start, end)

    return HttpResponse.json({
      code: 200,
      message: '成功',
      data: {
        list,
        total: mockData.contents.length,
        page,
        pageSize,
      },
    })
  }),

  http.get('/api/content/:id', ({ params }) => {
    const content = mockData.contents.find(c => c.id === params.id)
    if (content) {
      return HttpResponse.json({
        code: 200,
        message: '成功',
        data: content,
      })
    }
    return HttpResponse.json(
      { code: 404, message: '未找到', data: null },
      { status: 404 }
    )
  }),

  http.post('/api/content', async ({ request }) => {
    const body = await request.json() as any
    const newContent = {
      id: 'content-' + Date.now(),
      ...body,
      author: '当前用户',
      authorId: 'user-1',
      views: 0,
      likes: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    mockData.contents.unshift(newContent)
    return HttpResponse.json({
      code: 200,
      message: '创建成功',
      data: newContent,
    })
  }),

  http.put('/api/content/:id', async ({ params, request }) => {
    const body = await request.json() as any
    const index = mockData.contents.findIndex(c => c.id === params.id)
    if (index !== -1) {
      mockData.contents[index] = {
        ...mockData.contents[index],
        ...body,
        updatedAt: new Date().toISOString(),
      }
      return HttpResponse.json({
        code: 200,
        message: '更新成功',
        data: mockData.contents[index],
      })
    }
    return HttpResponse.json(
      { code: 404, message: '未找到', data: null },
      { status: 404 }
    )
  }),

  http.delete('/api/content/:id', ({ params }) => {
    const index = mockData.contents.findIndex(c => c.id === params.id)
    if (index !== -1) {
      mockData.contents.splice(index, 1)
      return HttpResponse.json({
        code: 200,
        message: '删除成功',
        data: null,
      })
    }
    return HttpResponse.json(
      { code: 404, message: '未找到', data: null },
      { status: 404 }
    )
  }),

  http.get('/api/users', ({ request }) => {
    const url = new URL(request.url)
    const page = parseInt(url.searchParams.get('page') || '1')
    const pageSize = parseInt(url.searchParams.get('pageSize') || '10')
    
    const start = (page - 1) * pageSize
    const end = start + pageSize
    const list = mockData.users.slice(start, end)

    return HttpResponse.json({
      code: 200,
      message: '成功',
      data: {
        list,
        total: mockData.users.length,
        page,
        pageSize,
      },
    })
  }),

  http.post('/api/users', async ({ request }) => {
    const body = await request.json() as any
    const newUser = {
      id: 'user-' + Date.now(),
      ...body,
      createdAt: new Date().toISOString(),
    }
    mockData.users.push(newUser)
    return HttpResponse.json({
      code: 200,
      message: '创建成功',
      data: newUser,
    })
  }),

  http.put('/api/users/:id', async ({ params, request }) => {
    const body = await request.json() as any
    const index = mockData.users.findIndex(u => u.id === params.id)
    if (index !== -1) {
      mockData.users[index] = {
        ...mockData.users[index],
        ...body,
      }
      return HttpResponse.json({
        code: 200,
        message: '更新成功',
        data: mockData.users[index],
      })
    }
    return HttpResponse.json(
      { code: 404, message: '未找到', data: null },
      { status: 404 }
    )
  }),

  http.delete('/api/users/:id', ({ params }) => {
    const index = mockData.users.findIndex(u => u.id === params.id)
    if (index !== -1) {
      mockData.users.splice(index, 1)
      return HttpResponse.json({
        code: 200,
        message: '删除成功',
        data: null,
      })
    }
    return HttpResponse.json(
      { code: 404, message: '未找到', data: null },
      { status: 404 }
    )
  }),

  http.get('/api/categories', () => {
    return HttpResponse.json({
      code: 200,
      message: '成功',
      data: mockData.categories,
    })
  }),

  http.post('/api/categories', async ({ request }) => {
    const body = await request.json() as any
    const newCategory = {
      id: 'cat-' + Date.now(),
      ...body,
      createdAt: new Date().toISOString(),
    }
    mockData.categories.push(newCategory)
    return HttpResponse.json({
      code: 200,
      message: '创建成功',
      data: newCategory,
    })
  }),

  http.put('/api/categories/:id', async ({ params, request }) => {
    const body = await request.json() as any
    const index = mockData.categories.findIndex(c => c.id === params.id)
    if (index !== -1) {
      mockData.categories[index] = {
        ...mockData.categories[index],
        ...body,
      }
      return HttpResponse.json({
        code: 200,
        message: '更新成功',
        data: mockData.categories[index],
      })
    }
    return HttpResponse.json(
      { code: 404, message: '未找到', data: null },
      { status: 404 }
    )
  }),

  http.delete('/api/categories/:id', ({ params }) => {
    const index = mockData.categories.findIndex(c => c.id === params.id)
    if (index !== -1) {
      mockData.categories.splice(index, 1)
      return HttpResponse.json({
        code: 200,
        message: '删除成功',
        data: null,
      })
    }
    return HttpResponse.json(
      { code: 404, message: '未找到', data: null },
      { status: 404 }
    )
  }),

  http.get('/api/company', () => {
    return HttpResponse.json({
      code: 200,
      message: '成功',
      data: mockData.company,
    })
  }),

  http.put('/api/company', async ({ request }) => {
    const body = await request.json() as any
    mockData.company = {
      ...mockData.company,
      ...body,
    }
    return HttpResponse.json({
      code: 200,
      message: '更新成功',
      data: mockData.company,
    })
  }),
]
