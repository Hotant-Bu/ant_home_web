export interface User {
  id: string
  username: string
  email: string
  role: 'admin' | 'editor' | 'viewer'
  avatar?: string
  status: 'active' | 'inactive'
  createdAt: string
  lastLogin?: string
}

export interface Content {
  id: string
  title: string
  content: string
  categoryId: string
  categoryName?: string
  author: string
  authorId: string
  status: 'draft' | 'published' | 'archived'
  views: number
  likes: number
  coverImage?: string
  tags: string[]
  createdAt: string
  updatedAt: string
  publishedAt?: string
}

export interface Category {
  id: string
  name: string
  description: string
  parentId?: string
  sort: number
  status: 'active' | 'inactive'
  createdAt: string
}

export interface Company {
  id: string
  name: string
  description: string
  logo?: string
  address: string
  phone: string
  email: string
  website: string
  foundedYear: number
  employeeCount: number
  industry: string
}

export interface DashboardStats {
  totalContent: number
  totalUsers: number
  totalViews: number
  totalCategories: number
  contentTrend: Array<{
    date: string
    count: number
  }>
  categoryDistribution: Array<{
    name: string
    value: number
  }>
  recentContent: Content[]
}

export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  token: string
  user: User
}

export interface ApiResponse<T = any> {
  // code: number
  // message: string
  // data: T
  success: boolean;
  message: string;
  data: T;
}

export interface PaginationParams {
  page: number
  pageSize: number
}

export interface PaginatedResponse<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

export interface ProjectCase {
  id: string
  title: string
  description: string
  type: 'image' | 'video'
  imageUrl?: string
  videoUrl?: string
  poster?: string
  technologies: string[]
  completedDate: string
  clientName?: string
}

export interface ProjectsSummary {

  id: number;
  title: string;
  description: string;
  category: string;

  cover_image: string | null;
  video_url: string | null;
  status: string;
  display_order: number;
  // 技术栈
  technologies: string[];
  completedDate: string;
  clientName?: string;

  created_by: number;
  created_at: Date; // 或者 string
  updated_at: Date; // 或者 string
}
