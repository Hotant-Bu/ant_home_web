import { useEffect } from 'react'
import { Card, Form, Input, Select, Button, Space, message, Upload, Tag } from 'antd'
import { SaveOutlined, ArrowLeftOutlined, UploadOutlined } from '@ant-design/icons'
import { useNavigate, useParams } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getContentById, createContent, updateContent } from '@/api/content'
import { getCategories } from '@/api/category'
import type { Content } from '@/types'

const { TextArea } = Input

export default function ContentEdit() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [form] = Form.useForm()
  const queryClient = useQueryClient()
  const isEdit = !!id

  const { data: content } = useQuery({
    queryKey: ['content', id],
    queryFn: () => getContentById(id!),
    enabled: isEdit,
  })

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  })

  useEffect(() => {
    if (content) {
      form.setFieldsValue({
        ...content,
        tags: content.tags || [],
      })
    }
  }, [content, form])

  const createMutation = useMutation({
    mutationFn: createContent,
    onSuccess: () => {
      message.success('创建成功')
      queryClient.invalidateQueries({ queryKey: ['contentList'] })
      navigate('/content')
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Content> }) =>
      updateContent(id, data),
    onSuccess: () => {
      message.success('更新成功')
      queryClient.invalidateQueries({ queryKey: ['contentList'] })
      queryClient.invalidateQueries({ queryKey: ['content', id] })
      navigate('/content')
    },
  })

  const onFinish = (values: any) => {
    if (isEdit) {
      updateMutation.mutate({ id: id!, data: values })
    } else {
      createMutation.mutate(values)
    }
  }

  return (
    <Card
      title={isEdit ? '编辑内容' : '新建内容'}
      extra={
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/content')}>
          返回列表
        </Button>
      }
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          status: 'draft',
          tags: [],
        }}
      >
        <Form.Item
          label="标题"
          name="title"
          rules={[{ required: true, message: '请输入标题' }]}
        >
          <Input placeholder="请输入内容标题" size="large" />
        </Form.Item>

        <Form.Item
          label="分类"
          name="categoryId"
          rules={[{ required: true, message: '请选择分类' }]}
        >
          <Select placeholder="请选择分类" size="large">
            {categories?.map((cat) => (
              <Select.Option key={cat.id} value={cat.id}>
                {cat.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          label="内容"
          name="content"
          rules={[{ required: true, message: '请输入内容' }]}
        >
          <TextArea
            rows={12}
            placeholder="请输入内容正文"
            showCount
            maxLength={10000}
          />
        </Form.Item>

        <Form.Item label="封面图片" name="coverImage">
          <Upload
            listType="picture-card"
            maxCount={1}
            beforeUpload={() => false}
          >
            <div>
              <UploadOutlined />
              <div style={{ marginTop: 8 }}>上传封面</div>
            </div>
          </Upload>
        </Form.Item>

        <Form.Item label="标签" name="tags">
          <Select
            mode="tags"
            placeholder="输入标签后按回车添加"
            style={{ width: '100%' }}
            tokenSeparators={[',']}
          />
        </Form.Item>

        <Form.Item
          label="状态"
          name="status"
          rules={[{ required: true, message: '请选择状态' }]}
        >
          <Select size="large">
            <Select.Option value="draft">
              <Tag color="default">草稿</Tag>
            </Select.Option>
            <Select.Option value="published">
              <Tag color="success">已发布</Tag>
            </Select.Option>
            <Select.Option value="archived">
              <Tag color="warning">已归档</Tag>
            </Select.Option>
          </Select>
        </Form.Item>

        <Form.Item>
          <Space>
            <Button
              type="primary"
              htmlType="submit"
              icon={<SaveOutlined />}
              loading={createMutation.isPending || updateMutation.isPending}
              size="large"
            >
              {isEdit ? '更新' : '创建'}
            </Button>
            <Button size="large" onClick={() => navigate('/content')}>
              取消
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  )
}
