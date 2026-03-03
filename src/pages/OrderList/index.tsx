import { useState } from 'react';
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  Tag,
  Typography,
  Popconfirm,
  message,
  Select,
  DatePicker,
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  EyeOutlined,
  DeleteOutlined,
  ExportOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

interface OrderRecord {
  key: string;
  orderId: string;
  customer: string;
  product: string;
  amount: number;
  status: 'completed' | 'processing' | 'pending' | 'cancelled';
  paymentMethod: string;
  createDate: string;
}

const statusConfig = {
  completed: { color: 'success', text: '已完成' },
  processing: { color: 'processing', text: '处理中' },
  pending: { color: 'warning', text: '待处理' },
  cancelled: { color: 'error', text: '已取消' },
};

const mockOrders: OrderRecord[] = [
  { key: '1', orderId: 'ORD-2024001', customer: '张三', product: 'iPhone 15 Pro', amount: 8999, status: 'completed', paymentMethod: '微信支付', createDate: '2024-03-01 10:30' },
  { key: '2', orderId: 'ORD-2024002', customer: '李四', product: 'MacBook Pro', amount: 15999, status: 'processing', paymentMethod: '支付宝', createDate: '2024-03-01 09:15' },
  { key: '3', orderId: 'ORD-2024003', customer: '王五', product: 'AirPods Pro', amount: 1999, status: 'pending', paymentMethod: '银行卡', createDate: '2024-02-29 16:42' },
  { key: '4', orderId: 'ORD-2024004', customer: '赵六', product: 'iPad Air', amount: 4799, status: 'completed', paymentMethod: '微信支付', createDate: '2024-02-29 11:20' },
  { key: '5', orderId: 'ORD-2024005', customer: '孙七', product: 'Apple Watch', amount: 3299, status: 'cancelled', paymentMethod: '支付宝', createDate: '2024-02-28 08:05' },
  { key: '6', orderId: 'ORD-2024006', customer: '周八', product: 'Mac Mini', amount: 5499, status: 'completed', paymentMethod: '银行卡', createDate: '2024-02-27 14:30' },
  { key: '7', orderId: 'ORD-2024007', customer: '吴九', product: 'HomePod', amount: 2299, status: 'processing', paymentMethod: '微信支付', createDate: '2024-02-25 09:00' },
  { key: '8', orderId: 'ORD-2024008', customer: '郑十', product: 'Magic Keyboard', amount: 2399, status: 'completed', paymentMethod: '支付宝', createDate: '2024-03-01 11:45' },
  { key: '9', orderId: 'ORD-2024009', customer: '陈一', product: 'AirTag 4件装', amount: 799, status: 'pending', paymentMethod: '微信支付', createDate: '2024-03-01 13:20' },
  { key: '10', orderId: 'ORD-2024010', customer: '刘二', product: 'iPhone 15', amount: 5999, status: 'completed', paymentMethod: '支付宝', createDate: '2024-02-28 15:10' },
];

export default function OrderList() {
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);

  const filteredOrders = mockOrders.filter((order) => {
    const matchSearch =
      order.orderId.includes(searchText) ||
      order.customer.includes(searchText) ||
      order.product.includes(searchText);
    const matchStatus = !statusFilter || order.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleDelete = (key: string) => {
    message.success('订单已删除');
  };

  const handleView = (record: OrderRecord) => {
    message.info(`查看订单：${record.orderId}`);
  };

  const columns: ColumnsType<OrderRecord> = [
    {
      title: '订单号',
      dataIndex: 'orderId',
      render: (text) => (
        <Text strong style={{ fontFamily: 'var(--font-heading)', fontSize: 13 }}>
          {text}
        </Text>
      ),
    },
    {
      title: '客户',
      dataIndex: 'customer',
      render: (text) => <Text style={{ fontSize: 13 }}>{text}</Text>,
    },
    {
      title: '商品',
      dataIndex: 'product',
      render: (text) => <Text style={{ fontSize: 13 }}>{text}</Text>,
    },
    {
      title: '金额',
      dataIndex: 'amount',
      sorter: (a, b) => a.amount - b.amount,
      render: (val) => (
        <Text strong style={{ color: 'var(--color-primary)' }}>
          ¥{val.toLocaleString()}
        </Text>
      ),
    },
    {
      title: '支付方式',
      dataIndex: 'paymentMethod',
      render: (text) => <Text type="secondary" style={{ fontSize: 13 }}>{text}</Text>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      filters: [
        { text: '已完成', value: 'completed' },
        { text: '处理中', value: 'processing' },
        { text: '待处理', value: 'pending' },
        { text: '已取消', value: 'cancelled' },
      ],
      onFilter: (value, record) => record.status === value,
      render: (status: OrderRecord['status']) => {
        const cfg = statusConfig[status];
        return <Tag color={cfg.color}>{cfg.text}</Tag>;
      },
    },
    {
      title: '创建时间',
      dataIndex: 'createDate',
      sorter: (a, b) => a.createDate.localeCompare(b.createDate),
      render: (text) => <Text type="secondary" style={{ fontSize: 13 }}>{text}</Text>,
    },
    {
      title: '操作',
      render: (_, record) => (
        <Space>
          <Button
            type="text"
            icon={<EyeOutlined />}
            size="small"
            onClick={() => handleView(record)}
          />
          <Popconfirm
            title="确定删除该订单？"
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
          订单管理
        </Title>
        <Text type="secondary" style={{ fontSize: 14 }}>
          查看和管理所有订单信息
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
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <Space size="middle" wrap>
            <Input
              placeholder="搜索订单号、客户或商品..."
              prefix={<SearchOutlined style={{ color: '#94a3b8' }} />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 280, borderRadius: 8 }}
              allowClear
            />
            <Select
              placeholder="订单状态"
              style={{ width: 140, borderRadius: 8 }}
              allowClear
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { label: '已完成', value: 'completed' },
                { label: '处理中', value: 'processing' },
                { label: '待处理', value: 'pending' },
                { label: '已取消', value: 'cancelled' },
              ]}
            />
            <RangePicker
              style={{ borderRadius: 8 }}
              placeholder={['开始日期', '结束日期']}
            />
          </Space>
          <Space>
            <Button
              icon={<ExportOutlined />}
              style={{ borderRadius: 8 }}
            >
              导出
            </Button>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{
                borderRadius: 8,
                background: 'var(--color-primary)',
                borderColor: 'var(--color-primary)',
              }}
            >
              新建订单
            </Button>
          </Space>
        </div>
        <Table<OrderRecord>
          columns={columns}
          dataSource={filteredOrders}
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
