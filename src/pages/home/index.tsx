import React from "react";
import { Card, Col, Row, Typography, Space } from "antd";
import {
    DashboardOutlined,
    FormOutlined,
    TeamOutlined,
    SettingOutlined,
    RocketOutlined,
    ThunderboltOutlined,
} from '@ant-design/icons';
import { MainBlock } from "../../components";
import { Link } from "react-router-dom";

const { Title, Paragraph, Text } = Typography;

const features = [
    { icon: <DashboardOutlined style={{ fontSize: 32 }} />, title: 'Dashboard', description: 'Analytics and statistics overview', to: '/dashboard', color: '#1976D2' },
    { icon: <TeamOutlined style={{ fontSize: 32 }} />, title: 'User Management', description: 'Manage students and teachers', to: '/students', color: '#43A047' },
    { icon: <FormOutlined style={{ fontSize: 32 }} />, title: 'Form Examples', description: 'Various form components and layouts', to: '/demoform', color: '#7B1FA2' },
    { icon: <SettingOutlined style={{ fontSize: 32 }} />, title: 'Settings', description: 'Configure app preferences and theme', to: '/settings', color: '#FF8F00' },
    { icon: <RocketOutlined style={{ fontSize: 32 }} />, title: 'Quick Start', description: 'Built with React, TypeScript & Ant Design', to: '/dashboard', color: '#C2185B' },
    { icon: <ThunderboltOutlined style={{ fontSize: 32 }} />, title: 'Fast & Modern', description: 'Powered by Vite for instant HMR', to: '/profile', color: '#0097A7' },
];

export const Home: React.FC = () => {
    return (
        <MainBlock>
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
                <Title level={2}>Welcome to AntDash Admin</Title>
                <Paragraph type="secondary" style={{ fontSize: 16, maxWidth: 600, margin: '0 auto' }}>
                    A modern admin template built with React, TypeScript, and Ant Design.
                    Explore the features below to get started.
                </Paragraph>
            </div>
            <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                {features.map((feature) => (
                    <Col xs={24} sm={12} lg={8} key={feature.title}>
                        <Link to={feature.to}>
                            <Card hoverable style={{ height: '100%' }}>
                                <Space direction="vertical" align="center" style={{ width: '100%' }}>
                                    <div style={{ color: feature.color }}>{feature.icon}</div>
                                    <Text strong>{feature.title}</Text>
                                    <Text type="secondary">{feature.description}</Text>
                                </Space>
                            </Card>
                        </Link>
                    </Col>
                ))}
            </Row>
        </MainBlock>
    )
}
