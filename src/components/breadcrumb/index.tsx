import { Breadcrumb } from 'antd';
import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { menuItems } from '../../constants';

export const MainBreadcrumb: React.FC = () => {
    const location = useLocation();

    const getBreadcrumb = (item: any) => {
        if (item.children) {
            return [
                {
                    title: item.label,
                    path: item.to,
                }
            ].concat(item.children.map(getBreadcrumb).flat(Infinity));
        }

        return {
            title: item.label,
            path: item.to
        }
    }

    const breadcrumbs: any = useMemo(() => { return menuItems.map(getBreadcrumb).flat(Infinity) }, []);
    const currentPath = location.pathname;
    const currentSegment = currentPath.split('/').slice(1);
    const filteredBreadcrumbs: any = useMemo(() => {
        return breadcrumbs.filter((crumb: { path: string | string[] }) => {
            return currentSegment.some((_segment: string, index: number) => {
                const pathToCheck = `/${currentSegment.slice(0, index + 1).join('/')}`;
                return crumb.path === pathToCheck;
            });
        });
    }, [breadcrumbs, currentSegment]);

    const items = filteredBreadcrumbs.map((item: any) => {
        const isLast = item.path === filteredBreadcrumbs[filteredBreadcrumbs.length - 1].path;
        return {
            key: item.path,
            title: isLast ? item.title : <Link to={item.path || '/'}>{item.title}</Link>,
        };
    });

    return (
        <Breadcrumb style={{ margin: '16px 0' }} items={items} />
    );
};
