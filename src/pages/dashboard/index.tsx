import React from 'react';
import { Card, Col, Row, Statistic, Table, Tag, Timeline, Typography, Progress, List, Avatar } from 'antd';
import {
    ArrowUpOutlined,
    ArrowDownOutlined,
    UserOutlined,
    ShoppingCartOutlined,
    DollarOutlined,
    EyeOutlined,
    CheckCircleOutlined,
    ClockCircleOutlined,
    SyncOutlined,
} from '@ant-design/icons';
import { MainBlock } from '../../components';

const { Title, Text } = Typography;

const recentOrders = [
    { key: '1', id: '#ORD-001', customer: 'John Smith', product: 'Wireless Headphones', amount: '$129.99', status: 'Completed', date: '2026-03-28' },
    { key: '2', id: '#ORD-002', customer: 'Sarah Johnson', product: 'Smart Watch', amount: '$299.00', status: 'Processing', date: '2026-03-29' },
    { key: '3', id: '#ORD-003', customer: 'Mike Wilson', product: 'Laptop Stand', amount: '$49.99', status: 'Shipped', date: '2026-03-30' },
    { key: '4', id: '#ORD-004', customer: 'Emily Davis', product: 'USB-C Hub', amount: '$79.50', status: 'Completed', date: '2026-03-30' },
    { key: '5', id: '#ORD-005', customer: 'Alex Brown', product: 'Mechanical Keyboard', amount: '$159.00', status: 'Pending', date: '2026-03-31' },
];

const orderColumns = [
    { title: 'Order ID', dataIndex: 'id', key: 'id' },
    { title: 'Customer', dataIndex: 'customer', key: 'customer' },
    { title: 'Product', dataIndex: 'product', key: 'product' },
    { title: 'Amount', dataIndex: 'amount', key: 'amount' },
    {
        title: 'Status', dataIndex: 'status', key: 'status',
        render: (status: string) => {
            const colorMap: Record<string, string> = {
                Completed: 'green', Processing: 'blue', Shipped: 'cyan', Pending: 'orange',
            };
            return <Tag color={colorMap[status]}>{status}</Tag>;
        },
    },
    { title: 'Date', dataIndex: 'date', key: 'date' },
];

const recentActivities = [
    { title: 'New user registered', description: 'john.doe@example.com', avatar: 'J', color: '#1976D2' },
    { title: 'Order #ORD-005 placed', description: 'Mechanical Keyboard - $159.00', avatar: 'O', color: '#43A047' },
    { title: 'Payment received', description: 'Order #ORD-004 - $79.50', avatar: 'P', color: '#FF8F00' },
    { title: 'Product review submitted', description: '5 stars for Wireless Headphones', avatar: 'R', color: '#7B1FA2' },
];

export const Dashboard: React.FC = () => {
    return (
        <MainBlock>
            <Title level={4} style={{ marginTop: 0 }}>Dashboard</Title>
            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Total Users"
                            value={12847}
                            prefix={<UserOutlined />}
                            suffix={
                                <Text type="success" style={{ fontSize: 14 }}>
                                    <ArrowUpOutlined /> 12%
                                </Text>
                            }
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Total Orders"
                            value={3462}
                            prefix={<ShoppingCartOutlined />}
                            suffix={
                                <Text type="success" style={{ fontSize: 14 }}>
                                    <ArrowUpOutlined /> 8%
                                </Text>
                            }
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Revenue"
                            value={48250}
                            precision={2}
                            prefix={<DollarOutlined />}
                            suffix={
                                <Text type="danger" style={{ fontSize: 14 }}>
                                    <ArrowDownOutlined /> 3%
                                </Text>
                            }
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Page Views"
                            value={89420}
                            prefix={<EyeOutlined />}
                            suffix={
                                <Text type="success" style={{ fontSize: 14 }}>
                                    <ArrowUpOutlined /> 24%
                                </Text>
                            }
                        />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <Col xs={24} lg={16}>
                    <Card title="Recent Orders" size="small">
                        <Table
                            columns={orderColumns}
                            dataSource={recentOrders}
                            pagination={false}
                            size="small"
                        />
                    </Card>
                </Col>
                <Col xs={24} lg={8}>
                    <Card title="Recent Activity" size="small">
                        <List
                            itemLayout="horizontal"
                            dataSource={recentActivities}
                            renderItem={(item) => (
                                <List.Item>
                                    <List.Item.Meta
                                        avatar={<Avatar style={{ backgroundColor: item.color }}>{item.avatar}</Avatar>}
                                        title={item.title}
                                        description={item.description}
                                    />
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <Col xs={24} lg={12}>
                    <Card title="Project Progress" size="small">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <div>
                                <Text>Website Redesign</Text>
                                <Progress percent={85} status="active" />
                            </div>
                            <div>
                                <Text>Mobile App v2.0</Text>
                                <Progress percent={62} status="active" strokeColor="#7B1FA2" />
                            </div>
                            <div>
                                <Text>API Integration</Text>
                                <Progress percent={100} />
                            </div>
                            <div>
                                <Text>Database Migration</Text>
                                <Progress percent={35} status="active" strokeColor="#FF8F00" />
                            </div>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} lg={12}>
                    <Card title="Timeline" size="small">
                        <Timeline
                            items={[
                                {
                                    dot: <CheckCircleOutlined style={{ color: '#43A047' }} />,
                                    children: 'Project kickoff meeting - March 1',
                                },
                                {
                                    dot: <CheckCircleOutlined style={{ color: '#43A047' }} />,
                                    children: 'Design phase completed - March 15',
                                },
                                {
                                    dot: <SyncOutlined spin style={{ color: '#1976D2' }} />,
                                    children: 'Development in progress - March 20',
                                },
                                {
                                    dot: <ClockCircleOutlined style={{ color: '#FF8F00' }} />,
                                    children: 'QA Testing - April 5',
                                },
                                {
                                    dot: <ClockCircleOutlined />,
                                    children: 'Production deployment - April 15',
                                },
                            ]}
                        />
                    </Card>
                </Col>
            </Row>
        </MainBlock>
    );
};
