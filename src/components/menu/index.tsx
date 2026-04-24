import React, { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import type { MenuProps } from 'antd';
import { Avatar, Button, ConfigProvider, Dropdown, Layout, Menu, Space, Switch, theme } from 'antd';
import { Outlet } from 'react-router-dom';
import { Header } from 'antd/es/layout/layout';
import { BulbOutlined, BulbFilled, DownOutlined, LogoutOutlined, MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined } from '@ant-design/icons';
import { useThemeMode } from '../../context/ThemeContext';
import { APP_NAME } from '../../strings';

const { Sider } = Layout;

type MenuItem = Required<MenuProps>['items'][number];

interface MainMenuProps {
    menuItems: MenuItem[];
}

const siderThemes = {
    light: {
        siderBg: '#283593',           // Indigo 800
        menuBg: '#283593',
        menuItemColor: 'rgba(255, 255, 255, 0.7)',
        menuItemHoverBg: 'rgba(255, 255, 255, 0.08)',
        menuItemSelectedBg: 'rgba(255, 255, 255, 0.16)',
        menuItemSelectedColor: '#FFFFFF',
        menuItemActiveBg: 'rgba(255, 255, 255, 0.12)',
        subMenuItemBg: '#1A237E',     // Indigo 900
        logoColor: '#FFFFFF',
        logoBorderColor: 'rgba(255, 255, 255, 0.12)',
    },
    dark: {
        siderBg: '#1A1A2E',
        menuBg: '#1A1A2E',
        menuItemColor: 'rgba(255, 255, 255, 0.65)',
        menuItemHoverBg: 'rgba(255, 255, 255, 0.06)',
        menuItemSelectedBg: 'rgba(121, 134, 203, 0.20)',  // Indigo 300 at 20%
        menuItemSelectedColor: '#9FA8DA',                   // Indigo 200
        menuItemActiveBg: 'rgba(121, 134, 203, 0.12)',
        subMenuItemBg: '#151526',
        logoColor: '#E0E0E0',
        logoBorderColor: 'rgba(255, 255, 255, 0.06)',
    },
};

export const MainMenu: React.FC<MainMenuProps> = ({ menuItems }) => {
    const [collapsed, setCollapsed] = useState(false);
    const { themeMode, toggleTheme } = useThemeMode();
    const {
        token: { colorBgContainer, colorText, colorTextSecondary, colorPrimary },
    } = theme.useToken();

    const siderColors = siderThemes[themeMode];

    const location = useLocation();
    const [openKeys, setOpenKeys] = useState<string[]>([]);
    const currentPath = location.pathname.split('/').slice(1)[0]
    const currentKey = useMemo(() => menuItems.find((item) => item?.key?.toString().includes(currentPath))?.key?.toString() || '', [currentPath, menuItems]);

    const onSelect: MenuProps['onSelect'] = ({ key }) => {
        if (openKeys.includes(key as string)) return;
    }

    const onOpenChange: MenuProps['onOpenChange'] = (keys) => {
        setOpenKeys(keys as string[]);
    }

    const logout: MenuProps['items'] = [
        {
            key: 'logout',
            label: (
                <a onClick={async () => {
                    console.log("logout")
                }}>
                    <Space>
                        <LogoutOutlined />
                        <span>Logout</span>
                    </Space>
                </a>
            )
        }
    ]

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider
                trigger={null}
                collapsible
                collapsed={collapsed}
                style={{ background: siderColors.siderBg }}
            >
                <div className="logo-container" style={{ borderBottom: `1px solid ${siderColors.logoBorderColor}` }}>
                    <div className="logo-content">
                        <img src="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg" alt="AndDash" style={{ width: 46, height: 43, borderRadius: 6 }} />
                        {!collapsed && <span className="logo-text" style={{ color: siderColors.logoColor }}>{APP_NAME}</span>}
                    </div>
                </div>
                <ConfigProvider theme={{
                    components: {
                        Menu: {
                            darkItemBg: siderColors.menuBg,
                            darkItemColor: siderColors.menuItemColor,
                            darkItemHoverBg: siderColors.menuItemHoverBg,
                            darkItemSelectedBg: siderColors.menuItemSelectedBg,
                            darkItemSelectedColor: siderColors.menuItemSelectedColor,
                            darkSubMenuItemBg: siderColors.subMenuItemBg,
                            itemBorderRadius: 6,
                            itemMarginInline: 8,
                        },
                    },
                }}>
                    <Menu theme="dark" selectedKeys={[currentKey]} mode="inline" items={menuItems} onSelect={onSelect} onOpenChange={onOpenChange} openKeys={openKeys} />
                </ConfigProvider>
            </Sider>
            <Layout>
                <Header style={{
                    padding: '0 24px',
                    background: colorBgContainer,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    height: '75px',
                    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.06)',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <Button
                            type="text"
                            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                            onClick={() => setCollapsed(!collapsed)}
                            style={{
                                fontSize: '16px',
                                width: 48,
                                height: 48,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <Switch
                            checkedChildren={<BulbFilled />}
                            unCheckedChildren={<BulbOutlined />}
                            checked={themeMode === 'dark'}
                            onChange={toggleTheme}
                            size="default"
                        />
                        <Dropdown menu={{ items: logout }} placement="bottomRight" trigger={['click']}>
                            <div className="user-dropdown">
                                <Avatar
                                    style={{
                                        backgroundColor: colorPrimary,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}
                                    icon={<UserOutlined />}
                                />
                                <span style={{
                                    color: colorText,
                                    fontSize: '14px',
                                    fontWeight: 500
                                }}>
                                    User
                                </span>
                                <DownOutlined style={{ fontSize: '12px', color: colorTextSecondary }} />
                            </div>
                        </Dropdown>
                    </div>
                </Header>
                <Outlet />
            </Layout>
        </Layout>
    );
};
