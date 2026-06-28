import { useEffect, useMemo, useState } from 'react'

import { MainLayout } from '@/layouts/MainLayout'
import {
  DashboardPage,
  OrdersPage,
  ReportsPage,
  SettingsPage,
  UsersPage,
} from '@/pages/Home'

const routes = [
  { path: '/', label: '工作台', page: <DashboardPage /> },
  { path: '/users', label: '用户管理', page: <UsersPage /> },
  { path: '/orders', label: '订单中心', page: <OrdersPage /> },
  { path: '/reports', label: '数据报表', page: <ReportsPage /> },
  { path: '/settings', label: '系统设置', page: <SettingsPage /> },
]

function getCurrentPath() {
  const hashPath = window.location.hash.replace(/^#/, '')

  return routes.some((route) => route.path === hashPath) ? hashPath : '/'
}

export function AppRoutes() {
  const [currentPath, setCurrentPath] = useState(getCurrentPath)

  useEffect(() => {
    const syncPath = () => setCurrentPath(getCurrentPath())

    window.addEventListener('hashchange', syncPath)

    return () => window.removeEventListener('hashchange', syncPath)
  }, [])

  const activeRoute = useMemo(
    () => routes.find((route) => route.path === currentPath) ?? routes[0],
    [currentPath],
  )

  return (
    <MainLayout currentPath={activeRoute.path} title={activeRoute.label}>
      {activeRoute.page}
    </MainLayout>
  )
}
