import { useState } from 'react';
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  Tag,
  Avatar,
  Typography,
  Popconfirm,
  message,
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Title, Text } = Typography;

interface UserRecord {
  key: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'active' | 'inactive';
  lastLogin: string;
  avatar?: string;
}

const roleConfig = {
  admin: { color: 'red', label: '管理员' },
  editor: { color: 'blue', label: '编辑' },
  viewer: { color: 'default', label: '访客' },
};

const mockUsers: UserRecord[] = [
  { key: '1', name: '张三', email: 'zhangsan@example.com', role: 'admin', status: 'active', lastLogin: '2024-03-01 10:30' },
  { key: '2', name: '李四', email: 'lisi@example.com', role: 'editor', status: 'active', lastLogin: '2024-03-01 09:15' },
  { key: '3', name: '王五', email: 'wangwu@example.com', role: 'viewer', status: 'inactive', lastLogin: '2024-02-28 16:42' },
  { key: '4', name: '赵六', email: 'zhaoliu@example.com', role: 'editor', status: 'active', lastLogin: '2024-02-29 11:20' },
  { key: '5', name: '孙七', email: 'sunqi@example.com', role: 'viewer', status: 'active', lastLogin: '2024-03-01 08:05' },
  { key: '6', name: '周八', email: 'zhouba@example.com', role: 'admin', status: 'active', lastLogin: '2024-02-27 14:30' },
  { key: '7', name: '吴九', email: 'wujiu@example.com', role: 'viewer', status: 'inactive', lastLogin: '2024-02-25 09:00' },
  { key: '8', name: '郑十', email: 'zhengshi@example.com', role: 'editor', status: 'active', lastLogin: '2024-03-01 11:45' },
];

export default function UserList() {
  const [searchText, setSearchText] = useState('');

  const filteredUsers = mockUsers.filter(
    (u) =>
      u.name.includes(searchText) ||
      u.email.toLowerCase().includes(searchText.toLowerCase()),
  );

  const handleDelete = (key: string) => {
    message.success('用户已删除');
  };

  const columns: ColumnsType<UserRecord> = [
    {
      title: '用户',
      dataIndex: 'name',
      render: (name, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar
            size={36}
            icon={<UserOutlined />}
            style={{
              background: record.role === 'admin'
                ? 'linear-gradient(135deg, #ef4444, #f97316)'
                : record.role === 'editor'
                  ? 'linear-gradient(135deg, #3b82f6, #6366f1)'
                  : 'linear-gradient(135deg, #94a3b8, #64748b)',
            }}
          />
          <div>
            <Text strong style={{ display: 'block', fontSize: 13 }}>{name}</Text>
            <Text type="secondary" style={{ fontSize: 12 }}>{record.email}</Text>
          </div>
        </div>
      ),
    },
    {
      title: '角色',
      dataIndex: 'role',
      filters: [
        { text: '管理员', value: 'admin' },
        { text: '编辑', value: 'editor' },
        { text: '访客', value: 'viewer' },
      ],
      onFilter: (value, record) => record.role === value,
      render: (role: UserRecord['role']) => {
        const cfg = roleConfig[role];
        return <Tag color={cfg.color}>{cfg.label}</Tag>;
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (status: string) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: status === 'active' ? '#10b981' : '#94a3b8',
            }}
          />
          <Text style={{ fontSize: 13 }}>{status === 'active' ? '活跃' : '未激活'}</Text>
        </div>
      ),
    },
    {
      title: '最后登录',
      dataIndex: 'lastLogin',
      sorter: (a, b) => a.lastLogin.localeCompare(b.lastLogin),
      render: (text) => <Text type="secondary" style={{ fontSize: 13 }}>{text}</Text>,
    },
    {
      title: '操作',
      render: (_, record) => (
        <Space>
          <Button type="text" icon={<EditOutlined />} size="small" />
          <Popconfirm
            title="确定删除该用户？"
            onConfirm={() => handleDelete(record.key)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="text" danger icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={4} style={{ fontFamily: 'var(--font-heading)', margin: 0 }}>
          用户管理
        </Title>
        <Text type="secondary" style={{ fontSize: 14 }}>
          管理系统中的所有用户账户
        </Text>
      </div>

      <Card
        bordered={false}
        style={{ borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-sm)' }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          <Input
            placeholder="搜索用户名或邮箱..."
            prefix={<SearchOutlined style={{ color: '#94a3b8' }} />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300, borderRadius: 8 }}
            allowClear
          />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            style={{
              borderRadius: 8,
              background: 'var(--color-primary)',
              borderColor: 'var(--color-primary)',
            }}
          >
            添加用户
          </Button>
        </div>
        <Table<UserRecord>
          columns={columns}
          dataSource={filteredUsers}
          pagination={{
            pageSize: 10,
            showTotal: (total) => `共 ${total} 条记录`,
            showSizeChanger: true,
          }}
        />
      </Card>
    </div>
  );
}
