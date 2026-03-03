import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Checkbox, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';

interface LoginForm {
  username: string;
  password: string;
  remember: boolean;
}

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (values: LoginForm) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      localStorage.setItem('token', 'mock-jwt-token');
      message.success('登录成功');
      navigate('/dashboard');
    } catch {
      message.error('登录失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        background: 'var(--color-sidebar-bg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative background elements */}
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '60vw',
          height: '60vw',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(13,148,136,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-30%',
          left: '-15%',
          width: '50vw',
          height: '50vw',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Left panel - branding */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '60px 80px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div style={{ maxWidth: 480 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              marginBottom: 60,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background:
                  'linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: 22,
                color: '#fff',
              }}
            >
              A
            </div>
            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
                fontFamily: 'var(--font-heading)',
                color: '#f1f5f9',
                letterSpacing: '-0.02em',
              }}
            >
              Admin Console
            </span>
          </div>

          <h1
            style={{
              fontSize: 42,
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              color: '#f8fafc',
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              marginBottom: 20,
            }}
          >
            高效管理
            <br />
            <span style={{ color: 'var(--color-primary)' }}>尽在掌控</span>
          </h1>
          <p
            style={{
              fontSize: 16,
              color: '#94a3b8',
              lineHeight: 1.7,
              maxWidth: 400,
            }}
          >
            一站式后台管理平台，提供数据可视化、用户管理、系统配置等丰富功能，助力业务高效运营。
          </p>

          <div
            style={{
              display: 'flex',
              gap: 32,
              marginTop: 48,
              borderTop: '1px solid rgba(255,255,255,0.06)',
              paddingTop: 32,
            }}
          >
            {[
              { value: '10K+', label: '活跃用户' },
              { value: '99.9%', label: '系统可用率' },
              { value: '50+', label: '功能模块' },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--color-primary)',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - login form */}
      <div
        style={{
          width: 480,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 40,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 380,
            padding: 40,
            background: 'var(--color-surface)',
            borderRadius: 16,
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }}
        >
          <h2
            style={{
              fontSize: 24,
              fontWeight: 700,
              fontFamily: 'var(--font-heading)',
              marginBottom: 6,
              color: 'var(--color-text)',
            }}
          >
            欢迎回来
          </h2>
          <p
            style={{
              color: 'var(--color-text-secondary)',
              fontSize: 14,
              marginBottom: 32,
            }}
          >
            请登录您的管理员账户
          </p>

          <Form<LoginForm>
            onFinish={handleSubmit}
            initialValues={{ remember: true }}
            size="large"
            layout="vertical"
          >
            <Form.Item
              name="username"
              rules={[{ required: true, message: '请输入用户名' }]}
            >
              <Input
                prefix={<UserOutlined style={{ color: '#94a3b8' }} />}
                placeholder="用户名"
                style={{ borderRadius: 10, height: 46 }}
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: '请输入密码' }]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: '#94a3b8' }} />}
                placeholder="密码"
                style={{ borderRadius: 10, height: 46 }}
              />
            </Form.Item>

            <Form.Item>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox>记住登录</Checkbox>
                </Form.Item>
                <a style={{ fontSize: 13 }}>忘记密码？</a>
              </div>
            </Form.Item>

            <Form.Item style={{ marginBottom: 0 }}>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                block
                style={{
                  height: 46,
                  borderRadius: 10,
                  fontWeight: 600,
                  fontSize: 15,
                  background: 'var(--color-primary)',
                  borderColor: 'var(--color-primary)',
                }}
              >
                登 录
              </Button>
            </Form.Item>
          </Form>

          <p
            style={{
              textAlign: 'center',
              marginTop: 24,
              fontSize: 13,
              color: 'var(--color-text-secondary)',
            }}
          >
            演示账户：admin / admin123
          </p>
        </div>
      </div>
    </div>
  );
}
