import React from 'react';
import { Avatar, Card, Col, Descriptions, Divider, Row, Tag, Typography, List, Button, Space } from 'antd';
import {
    UserOutlined,
    MailOutlined,
    PhoneOutlined,
    EnvironmentOutlined,
    GithubOutlined,
    LinkedinOutlined,
    EditOutlined,
} from '@ant-design/icons';
import { MainBlock } from '../../components';

const { Title, Text, Paragraph } = Typography;

const skills = ['React', 'TypeScript', 'Node.js', 'Ant Design', 'PostgreSQL', 'Docker', 'AWS', 'GraphQL'];

const activityLog = [
    { title: 'Updated profile picture', time: '2 hours ago' },
    { title: 'Completed project "Dashboard Redesign"', time: '1 day ago' },
    { title: 'Added new team member', time: '3 days ago' },
    { title: 'Deployed v2.1.0 to production', time: '1 week ago' },
    { title: 'Created new repository', time: '2 weeks ago' },
];

export const Profile: React.FC = () => {
    return (
        <MainBlock showBreadcrumb>
            <Row gutter={[24, 24]}>
                <Col xs={24} lg={8}>
                    <Card>
                        <div style={{ textAlign: 'center' }}>
                            <Avatar size={100} icon={<UserOutlined />} style={{ backgroundColor: '#1890ff' }} />
                            <Title level={4} style={{ marginTop: 16, marginBottom: 4 }}>John Doe</Title>
                            <Text type="secondary">Senior Software Engineer</Text>
                            <Paragraph type="secondary" style={{ marginTop: 12 }}>
                                Passionate about building great user experiences with modern web technologies.
                            </Paragraph>
                            <Space>
                                <Button icon={<EditOutlined />} type="primary">Edit Profile</Button>
                            </Space>
                        </div>
                        <Divider />
                        <Space direction="vertical" style={{ width: '100%' }} size="middle">
                            <Space><MailOutlined /> <Text>john.doe@example.com</Text></Space>
                            <Space><PhoneOutlined /> <Text>+1 (555) 123-4567</Text></Space>
                            <Space><EnvironmentOutlined /> <Text>San Francisco, CA</Text></Space>
                            <Space><GithubOutlined /> <Text>github.com/johndoe</Text></Space>
                            <Space><LinkedinOutlined /> <Text>linkedin.com/in/johndoe</Text></Space>
                        </Space>
                        <Divider />
                        <Title level={5}>Skills</Title>
                        <div>
                            {skills.map((skill) => (
                                <Tag key={skill} color="blue" style={{ marginBottom: 8 }}>{skill}</Tag>
                            ))}
                        </div>
                    </Card>
                </Col>
                <Col xs={24} lg={16}>
                    <Card title="About" style={{ marginBottom: 24 }}>
                        <Descriptions column={{ xs: 1, sm: 2 }} layout="vertical">
                            <Descriptions.Item label="Full Name">John Doe</Descriptions.Item>
                            <Descriptions.Item label="Role">Senior Software Engineer</Descriptions.Item>
                            <Descriptions.Item label="Department">Engineering</Descriptions.Item>
                            <Descriptions.Item label="Team">Frontend Platform</Descriptions.Item>
                            <Descriptions.Item label="Joined">January 15, 2024</Descriptions.Item>
                            <Descriptions.Item label="Location">San Francisco, CA</Descriptions.Item>
                            <Descriptions.Item label="Status">
                                <Tag color="green">Active</Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Manager">Jane Smith</Descriptions.Item>
                        </Descriptions>
                    </Card>
                    <Card title="Recent Activity">
                        <List
                            itemLayout="horizontal"
                            dataSource={activityLog}
                            renderItem={(item) => (
                                <List.Item>
                                    <List.Item.Meta
                                        title={item.title}
                                        description={item.time}
                                    />
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>
            </Row>
        </MainBlock>
    );
};
