import type { PropsWithChildren } from 'react'

import './MainLayout.css'

const menuItems = [
  { label: '工作台', href: '#/' },
  { label: '用户管理', href: '#/users' },
  { label: '订单中心', href: '#/orders' },
  { label: '数据报表', href: '#/reports' },
  { label: '系统设置', href: '#/settings' },
]

type MainLayoutProps = PropsWithChildren<{
  currentPath: string
  title: string
}>

export function MainLayout({ children, currentPath, title }: MainLayoutProps) {
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <a className="app-brand" href="#/">
          <span className="app-brand__mark">D</span>
          <span>
            <strong>Deomo Admin</strong>
            <small>后台管理系统</small>
          </span>
        </a>

        <nav className="app-menu" aria-label="主导航">
          {menuItems.map((item) => (
            <a
              className={
                item.href === `#${currentPath}` ? 'app-menu__item is-active' : 'app-menu__item'
              }
              href={item.href}
              key={item.label}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </aside>

      <div className="app-workspace">
        <header className="app-header">
          <div>
            <p className="app-header__eyebrow">企业运营中心</p>
            <h1>{title}</h1>
          </div>
          <div className="app-header__actions">
            <label className="app-search">
              <span>搜索</span>
              <input type="search" placeholder="搜索用户、订单或模块" />
            </label>
            <button className="app-avatar" type="button" aria-label="个人中心">
              管
            </button>
          </div>
        </header>

        <main className="app-main">{children}</main>
      </div>
    </div>
  )
}
