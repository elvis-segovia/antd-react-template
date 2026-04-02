import { ConfigProvider, theme } from "antd"
import { MainMenu } from "./components"
import type { MenuProps } from 'antd';
import { Link } from "react-router-dom";
import { menuItems } from "./constants";
import { ThemeProvider, useThemeMode } from "./context/ThemeContext";

type MenuItem = Required<MenuProps>['items'][number];

const getMenuChildren = (item: any) => {
	if (item.children) {
		const { children, ...rest } = item;
		const childrenItems = children.filter((child: any) => child.show === 'true').map(getMenuChildren)
		if (childrenItems.length === 0) {
			return {
				...rest,
				label: rest.to ? <Link to={rest.to}>{rest.label}</Link> : rest.label
			}
		} else {
			return {
				...item,
				children: childrenItems
			};
		}
	}
	return item.show === 'false' ? null : {
		...item,
		label: item.to ? <Link to={item.to}>{item.label}</Link> : item.label
	};
}

const items: MenuItem[] = menuItems.map((item) => {
	return getMenuChildren(item);
});

const lightTheme = {
	algorithm: theme.defaultAlgorithm,
	token: {
		colorPrimary: '#3F51B5',       // Indigo 500
		colorLink: '#1976D2',          // Blue 700
		colorSuccess: '#43A047',       // Green 600
		colorWarning: '#FF8F00',       // Amber 800
		colorError: '#E53935',         // Red 600
		colorInfo: '#0097A7',          // Cyan 700
		colorBgContainer: '#FFFFFF',
		colorBgElevated: '#FFFFFF',
		colorBgLayout: '#F5F5F5',      // Grey 100
		borderRadius: 8,
		colorBorder: '#E0E0E0',        // Grey 300
		colorTextBase: '#212121',      // Grey 900
	},
};

const darkTheme = {
	algorithm: theme.darkAlgorithm,
	token: {
		colorPrimary: '#7986CB',       // Indigo 300
		colorLink: '#64B5F6',          // Blue 300
		colorSuccess: '#66BB6A',       // Green 400
		colorWarning: '#FFB74D',       // Orange 300
		colorError: '#EF5350',         // Red 400
		colorInfo: '#4DD0E1',          // Cyan 300
		colorBgContainer: '#1E1E1E',
		colorBgElevated: '#2C2C2C',
		colorBgLayout: '#121212',
		borderRadius: 8,
		colorBorder: '#424242',        // Grey 800
		colorTextBase: '#E0E0E0',      // Grey 300
	},
};

function AppContent() {
	const { themeMode } = useThemeMode();
	const currentTheme = themeMode === 'dark' ? darkTheme : lightTheme;

	return (
		<ConfigProvider theme={currentTheme}>
			<MainMenu menuItems={items} />
		</ConfigProvider>
	)
}

function App() {
	return (
		<ThemeProvider>
			<AppContent />
		</ThemeProvider>
	)
}

export default App
