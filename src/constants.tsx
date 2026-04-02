import {
	HomeOutlined, PlayCircleOutlined, ContactsOutlined, TeamOutlined,
	FormOutlined, DashboardOutlined, UserOutlined, SettingOutlined
} from '@ant-design/icons';
import { Home } from './pages/home';
import { StudentsList } from './pages/students';
import { TeachersList } from './pages/teachers';
import { DemoForm, ModalForm } from './pages/forms';
import { MoviesCreate, MoviesList } from './pages/movies';
import { Dashboard } from './pages/dashboard';
import { Profile } from './pages/profile';
import { Settings } from './pages/settings';
import LoginForm from './pages/login';

export const menuItems = [
    { key: '/', icon: <HomeOutlined />, label: 'Home', to: '/', component: <Home /> },
    { key: '/dashboard', icon: <DashboardOutlined />, label: 'Dashboard', to: '/dashboard', component: <Dashboard /> },
    {
        key: '/movies',
        icon: <PlayCircleOutlined />,
        label: 'Movies',
        to: '/movies',
        component: <MoviesList />,
        children: [
            {
                key: '/movies/add',
                label: 'Add',
                to: '/movies/add',
                component: <MoviesCreate />,
                show: false
            }
        ]
    },
    {
        key: '/students',
        icon: <ContactsOutlined />,
        label: 'Students',
        to: '/students',
        component: <StudentsList />,
        children: [
            { key: '/students/option1', label: 'Option 1', to: '/students/option1', show: false },
        ]
    },
    { key: '/teachers', icon: <TeamOutlined />, label: 'Teachers', to: '/teachers', component: <TeachersList /> },
    {
        key: 'sub1',
        label: 'Forms',
        icon: <FormOutlined />,
        children: [
            { key: '/demoform', label: 'Form Demo', to: '/demoform', show: 'true', component: <DemoForm /> },
            { key: '/modalform', label: 'Modal Form', to: '/modalform', show: 'true', component: <ModalForm /> },
        ],
    },
    { key: '/profile', icon: <UserOutlined />, label: 'Profile', to: '/profile', component: <Profile /> },
    { key: '/settings', icon: <SettingOutlined />, label: 'Settings', to: '/settings', component: <Settings /> },
    {
        key: 'login',
        label: 'Login',
        to: '/login',
        component: <LoginForm />,
    }
];

export const strings = {
    searchPlaceholder: 'Search...'
}
