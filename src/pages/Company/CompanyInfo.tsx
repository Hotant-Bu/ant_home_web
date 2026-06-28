import { Card, Form, Input, InputNumber, Button, Space, message, Upload, Avatar } from 'antd'
import { SaveOutlined, UploadOutlined, BankOutlined } from '@ant-design/icons'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getCompanyInfo, updateCompanyInfo } from '@/api/company'
import type { Company } from '@/types'

const { TextArea } = Input

export default function CompanyInfo() {
  const [form] = Form.useForm()
  const queryClient = useQueryClient()

  const { data: company, isLoading } = useQuery({
    queryKey: ['companyInfo'],
    queryFn: getCompanyInfo,
  })

  const updateMutation = useMutation({
    mutationFn: (data: Partial<Company>) => updateCompanyInfo(data),
    onSuccess: () => {
      message.success('更新成功')
      queryClient.invalidateQueries({ queryKey: ['companyInfo'] })
    },
  })

  const onFinish = (values: any) => {
    updateMutation.mutate(values)
  }

  if (isLoading) {
    return <Card loading />
  }

  return (
    <Card title="公司信息">
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Avatar
            size={120}
            icon={<BankOutlined />}
            src={company?.logo}
            style={{ backgroundColor: '#1890ff' }}
          />
          <div style={{ marginTop: 16 }}>
            <Upload
              showUploadList={false}
              beforeUpload={() => false}
            >
              <Button icon={<UploadOutlined />}>更换Logo</Button>
            </Upload>
          </div>
        </div>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={company || {}}
        >
          <Form.Item
            label="公司名称"
            name="name"
            rules={[{ required: true, message: '请输入公司名称' }]}
          >
            <Input placeholder="请输入公司名称" size="large" />
          </Form.Item>

          <Form.Item
            label="公司简介"
            name="description"
            rules={[{ required: true, message: '请输入公司简介' }]}
          >
            <TextArea
              rows={4}
              placeholder="请输入公司简介"
              showCount
              maxLength={500}
            />
          </Form.Item>

          <Form.Item
            label="公司地址"
            name="address"
            rules={[{ required: true, message: '请输入公司地址' }]}
          >
            <Input placeholder="请输入公司地址" />
          </Form.Item>

          <Form.Item
            label="联系电话"
            name="phone"
            rules={[{ required: true, message: '请输入联系电话' }]}
          >
            <Input placeholder="请输入联系电话" />
          </Form.Item>

          <Form.Item
            label="电子邮箱"
            name="email"
            rules={[
              { required: true, message: '请输入电子邮箱' },
              { type: 'email', message: '请输入有效的邮箱地址' },
            ]}
          >
            <Input placeholder="请输入电子邮箱" />
          </Form.Item>

          <Form.Item
            label="公司网站"
            name="website"
            rules={[{ required: true, message: '请输入公司网站' }]}
          >
            <Input placeholder="https://www.example.com" />
          </Form.Item>

          <Form.Item
            label="成立年份"
            name="foundedYear"
            rules={[{ required: true, message: '请输入成立年份' }]}
          >
            <InputNumber
              min={1900}
              max={new Date().getFullYear()}
              style={{ width: '100%' }}
              placeholder="请输入成立年份"
            />
          </Form.Item>

          <Form.Item
            label="员工人数"
            name="employeeCount"
            rules={[{ required: true, message: '请输入员工人数' }]}
          >
            <InputNumber
              min={1}
              style={{ width: '100%' }}
              placeholder="请输入员工人数"
            />
          </Form.Item>

          <Form.Item
            label="所属行业"
            name="industry"
            rules={[{ required: true, message: '请输入所属行业' }]}
          >
            <Input placeholder="请输入所属行业" />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button
                type="primary"
                htmlType="submit"
                icon={<SaveOutlined />}
                loading={updateMutation.isPending}
                size="large"
              >
                保存
              </Button>
              <Button size="large" onClick={() => form.resetFields()}>
                重置
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </div>
    </Card>
  )
}
