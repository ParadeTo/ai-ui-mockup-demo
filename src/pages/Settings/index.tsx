import {
  Card,
  Form,
  Input,
  Button,
  Switch,
  Select,
  Divider,
  Typography,
  Row,
  Col,
  Avatar,
  Upload,
  message,
} from 'antd';
import { UploadOutlined, UserOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

export default function Settings() {
  const [form] = Form.useForm();

  const handleSave = () => {
    message.success('设置已保存');
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={4} style={{ fontFamily: 'var(--font-heading)', margin: 0 }}>
          系统设置
        </Title>
        <Text type="secondary" style={{ fontSize: 14 }}>
          管理您的账户信息和系统偏好设置
        </Text>
      </div>

      <Row gutter={[20, 20]}>
        <Col xs={24} lg={16}>
          <Card
            title={
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
                个人信息
              </span>
            }
            bordered={false}
            style={{ borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-sm)' }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                marginBottom: 32,
              }}
            >
              <Avatar
                size={72}
                icon={<UserOutlined />}
                style={{
                  background: 'linear-gradient(135deg, var(--color-primary), #06b6d4)',
                  fontSize: 28,
                }}
              />
              <div>
                <Upload showUploadList={false}>
                  <Button icon={<UploadOutlined />} style={{ borderRadius: 8 }}>
                    更换头像
                  </Button>
                </Upload>
                <Text
                  type="secondary"
                  style={{ display: 'block', marginTop: 6, fontSize: 12 }}
                >
                  支持 JPG、PNG 格式，文件大小不超过 2MB
                </Text>
              </div>
            </div>

            <Form
              form={form}
              layout="vertical"
              initialValues={{
                name: '管理员',
                email: 'admin@example.com',
                phone: '138****8888',
                department: '技术部',
              }}
              onFinish={handleSave}
            >
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item label="姓名" name="name">
                    <Input style={{ borderRadius: 8 }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="邮箱" name="email">
                    <Input style={{ borderRadius: 8 }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="手机号" name="phone">
                    <Input style={{ borderRadius: 8 }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="部门" name="department">
                    <Input style={{ borderRadius: 8 }} />
                  </Form.Item>
                </Col>
              </Row>
              <Button
                type="primary"
                htmlType="submit"
                style={{
                  borderRadius: 8,
                  background: 'var(--color-primary)',
                  borderColor: 'var(--color-primary)',
                }}
              >
                保存修改
              </Button>
            </Form>
          </Card>

          <Card
            title={
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
                修改密码
              </span>
            }
            bordered={false}
            style={{
              borderRadius: 'var(--radius)',
              boxShadow: 'var(--shadow-sm)',
              marginTop: 20,
            }}
          >
            <Form layout="vertical" onFinish={() => message.success('密码已修改')}>
              <Form.Item label="当前密码" name="currentPassword">
                <Input.Password style={{ borderRadius: 8 }} />
              </Form.Item>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item label="新密码" name="newPassword">
                    <Input.Password style={{ borderRadius: 8 }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="确认新密码" name="confirmPassword">
                    <Input.Password style={{ borderRadius: 8 }} />
                  </Form.Item>
                </Col>
              </Row>
              <Button
                type="primary"
                htmlType="submit"
                style={{
                  borderRadius: 8,
                  background: 'var(--color-primary)',
                  borderColor: 'var(--color-primary)',
                }}
              >
                更新密码
              </Button>
            </Form>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card
            title={
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
                通知设置
              </span>
            }
            bordered={false}
            style={{ borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-sm)' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                { label: '邮件通知', desc: '接收系统邮件通知', default: true },
                { label: '浏览器通知', desc: '启用浏览器推送通知', default: true },
                { label: '安全提醒', desc: '登录和安全相关通知', default: true },
                { label: '营销消息', desc: '接收产品更新和促销信息', default: false },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <Text strong style={{ fontSize: 13, display: 'block' }}>
                      {item.label}
                    </Text>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {item.desc}
                    </Text>
                  </div>
                  <Switch defaultChecked={item.default} size="small" />
                </div>
              ))}
            </div>
          </Card>

          <Card
            title={
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
                系统偏好
              </span>
            }
            bordered={false}
            style={{
              borderRadius: 'var(--radius)',
              boxShadow: 'var(--shadow-sm)',
              marginTop: 20,
            }}
          >
            <Form layout="vertical">
              <Form.Item label="语言">
                <Select
                  defaultValue="zh-CN"
                  options={[
                    { value: 'zh-CN', label: '简体中文' },
                    { value: 'en-US', label: 'English' },
                  ]}
                  style={{ borderRadius: 8 }}
                />
              </Form.Item>
              <Form.Item label="时区">
                <Select
                  defaultValue="Asia/Shanghai"
                  options={[
                    { value: 'Asia/Shanghai', label: 'UTC+8 北京时间' },
                    { value: 'America/New_York', label: 'UTC-5 东部时间' },
                    { value: 'Europe/London', label: 'UTC+0 伦敦时间' },
                  ]}
                  style={{ borderRadius: 8 }}
                />
              </Form.Item>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
