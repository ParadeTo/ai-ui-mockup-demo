import { Card, Col, Row, Statistic, Table, Tag, Progress, Typography } from 'antd';
import {
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  RiseOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Title, Text } = Typography;

interface RecentOrder {
  key: string;
  orderId: string;
  customer: string;
  amount: number;
  status: 'completed' | 'processing' | 'pending' | 'cancelled';
  date: string;
}

const statusConfig = {
  completed: { color: 'success', text: '已完成' },
  processing: { color: 'processing', text: '处理中' },
  pending: { color: 'warning', text: '待处理' },
  cancelled: { color: 'error', text: '已取消' },
};

const recentOrders: RecentOrder[] = [
  { key: '1', orderId: 'ORD-2024001', customer: '张三', amount: 1280, status: 'completed', date: '2024-03-01' },
  { key: '2', orderId: 'ORD-2024002', customer: '李四', amount: 3560, status: 'processing', date: '2024-03-01' },
  { key: '3', orderId: 'ORD-2024003', customer: '王五', amount: 890, status: 'pending', date: '2024-02-29' },
  { key: '4', orderId: 'ORD-2024004', customer: '赵六', amount: 4200, status: 'completed', date: '2024-02-29' },
  { key: '5', orderId: 'ORD-2024005', customer: '孙七', amount: 2150, status: 'cancelled', date: '2024-02-28' },
];

const columns: ColumnsType<RecentOrder> = [
  {
    title: '订单号',
    dataIndex: 'orderId',
    render: (text) => <Text strong style={{ fontFamily: 'var(--font-heading)', fontSize: 13 }}>{text}</Text>,
  },
  { title: '客户', dataIndex: 'customer' },
  {
    title: '金额',
    dataIndex: 'amount',
    render: (val) => <Text strong>¥{val.toLocaleString()}</Text>,
  },
  {
    title: '状态',
    dataIndex: 'status',
    render: (status: RecentOrder['status']) => {
      const cfg = statusConfig[status];
      return <Tag color={cfg.color}>{cfg.text}</Tag>;
    },
  },
  { title: '日期', dataIndex: 'date' },
];

const statCards = [
  {
    title: '总用户数',
    value: 12846,
    prefix: <UserOutlined />,
    change: 12.5,
    gradient: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)',
  },
  {
    title: '总订单数',
    value: 3628,
    prefix: <ShoppingCartOutlined />,
    change: 8.2,
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
  },
  {
    title: '总收入',
    value: 528600,
    prefix: <DollarOutlined />,
    change: -2.4,
    isCurrency: true,
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
  },
  {
    title: '转化率',
    value: 3.24,
    prefix: <RiseOutlined />,
    change: 1.8,
    suffix: '%',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
  },
];

const topCategories = [
  { name: '电子产品', percent: 78, color: '#0d9488' },
  { name: '服装鞋帽', percent: 62, color: '#8b5cf6' },
  { name: '家居用品', percent: 45, color: '#f59e0b' },
  { name: '食品饮料', percent: 38, color: '#ec4899' },
];

export default function Dashboard() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={4} style={{ fontFamily: 'var(--font-heading)', margin: 0 }}>
          仪表盘
        </Title>
        <Text type="secondary" style={{ fontSize: 14 }}>
          欢迎回来，这是您的业务数据概览
        </Text>
      </div>

      <Row gutter={[20, 20]}>
        {statCards.map((card) => (
          <Col xs={24} sm={12} lg={6} key={card.title}>
            <Card
              bordered={false}
              style={{
                borderRadius: 'var(--radius)',
                boxShadow: 'var(--shadow-sm)',
                height: '100%',
              }}
              bodyStyle={{ padding: 20 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <Text type="secondary" style={{ fontSize: 13 }}>{card.title}</Text>
                  <div
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      fontFamily: 'var(--font-heading)',
                      letterSpacing: '-0.02em',
                      marginTop: 4,
                    }}
                  >
                    {card.isCurrency && '¥'}
                    {card.value.toLocaleString()}
                    {card.suffix}
                  </div>
                </div>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: card.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: 20,
                  }}
                >
                  {card.prefix}
                </div>
              </div>
              <div style={{ marginTop: 12, fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}>
                {card.change > 0 ? (
                  <span style={{ color: '#10b981' }}>
                    <ArrowUpOutlined /> +{card.change}%
                  </span>
                ) : (
                  <span style={{ color: '#ef4444' }}>
                    <ArrowDownOutlined /> {card.change}%
                  </span>
                )}
                <Text type="secondary" style={{ fontSize: 12 }}>较上月</Text>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
        <Col xs={24} lg={16}>
          <Card
            title={
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
                最近订单
              </span>
            }
            bordered={false}
            style={{ borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-sm)' }}
          >
            <Table<RecentOrder>
              columns={columns}
              dataSource={recentOrders}
              pagination={false}
              size="middle"
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card
            title={
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
                热门分类
              </span>
            }
            bordered={false}
            style={{ borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-sm)', height: '100%' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {topCategories.map((cat) => (
                <div key={cat.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <Text style={{ fontSize: 13, fontWeight: 500 }}>{cat.name}</Text>
                    <Text strong style={{ fontSize: 13 }}>{cat.percent}%</Text>
                  </div>
                  <Progress
                    percent={cat.percent}
                    showInfo={false}
                    strokeColor={cat.color}
                    trailColor="#f1f5f9"
                    size="small"
                  />
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
