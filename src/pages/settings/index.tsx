import React from 'react';
import { Card, Form, Input, Button, Switch, Select, Divider, Typography, Row, Col, notification } from 'antd';
import { MainBlock } from '../../components';
import { useThemeMode } from '../../context/ThemeContext';

const { Title, Text } = Typography;

export const Settings: React.FC = () => {
    const { themeMode, toggleTheme } = useThemeMode();

    const onFinish = (values: Record<string, unknown>) => {
        console.log('Settings saved:', values);
        notification.success({
            message: 'Settings Saved',
            description: 'Your settings have been updated successfully.',
        });
    };

    return (
        <MainBlock showBreadcrumb>
            <Title level={4} style={{ marginTop: 0 }}>Settings</Title>
            <Row gutter={[24, 24]}>
                <Col xs={24} lg={16}>
                    <Card title="General Settings" style={{ marginBottom: 24 }}>
                        <Form layout="vertical" onFinish={onFinish} initialValues={{
                            appName: 'AntDash Admin',
                            language: 'en',
                            timezone: 'UTC-8',
                        }}>
                            <Form.Item label="Application Name" name="appName">
                                <Input />
                            </Form.Item>
                            <Form.Item label="Language" name="language">
                                <Select>
                                    <Select.Option value="en">English</Select.Option>
                                    <Select.Option value="es">Spanish</Select.Option>
                                    <Select.Option value="fr">French</Select.Option>
                                    <Select.Option value="de">German</Select.Option>
                                </Select>
                            </Form.Item>
                            <Form.Item label="Timezone" name="timezone">
                                <Select>
                                    <Select.Option value="UTC-8">Pacific Time (UTC-8)</Select.Option>
                                    <Select.Option value="UTC-5">Eastern Time (UTC-5)</Select.Option>
                                    <Select.Option value="UTC+0">UTC</Select.Option>
                                    <Select.Option value="UTC+1">Central European Time (UTC+1)</Select.Option>
                                </Select>
                            </Form.Item>
                            <Form.Item>
                                <Button type="primary" htmlType="submit">Save Changes</Button>
                            </Form.Item>
                        </Form>
                    </Card>

                    <Card title="Notification Settings">
                        <Form layout="vertical">
                            <Form.Item label="Email Notifications" valuePropName="checked">
                                <Switch defaultChecked />
                                <Text type="secondary" style={{ marginLeft: 8 }}>Receive email notifications for important updates</Text>
                            </Form.Item>
                            <Form.Item label="Push Notifications" valuePropName="checked">
                                <Switch defaultChecked />
                                <Text type="secondary" style={{ marginLeft: 8 }}>Enable browser push notifications</Text>
                            </Form.Item>
                            <Form.Item label="Weekly Digest" valuePropName="checked">
                                <Switch />
                                <Text type="secondary" style={{ marginLeft: 8 }}>Receive a weekly summary email</Text>
                            </Form.Item>
                        </Form>
                    </Card>
                </Col>
                <Col xs={24} lg={8}>
                    <Card title="Appearance" style={{ marginBottom: 24 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <Text strong>Dark Mode</Text>
                                <br />
                                <Text type="secondary">Toggle dark theme</Text>
                            </div>
                            <Switch
                                checked={themeMode === 'dark'}
                                onChange={toggleTheme}
                            />
                        </div>
                    </Card>
                    <Card title="Danger Zone">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <div>
                                <Text strong>Reset Settings</Text>
                                <br />
                                <Text type="secondary">Reset all settings to default values</Text>
                                <br />
                                <Button danger style={{ marginTop: 8 }}>Reset</Button>
                            </div>
                            <Divider />
                            <div>
                                <Text strong>Delete Account</Text>
                                <br />
                                <Text type="secondary">Permanently delete your account and all data</Text>
                                <br />
                                <Button danger type="primary" style={{ marginTop: 8 }}>Delete Account</Button>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>
        </MainBlock>
    );
};
