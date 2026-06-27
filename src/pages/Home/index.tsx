import { useMemo, useState } from 'react'

import { Button } from '@/components/ui/Button'

import './HomePage.css'

const metrics = [
  { label: '今日成交额', value: '¥128,430', change: '+12.8%', tone: 'blue' },
  { label: '新增用户', value: '1,284', change: '+8.2%', tone: 'green' },
  { label: '待处理工单', value: '36', change: '-4.1%', tone: 'amber' },
  { label: '系统告警', value: '3', change: '需关注', tone: 'red' },
]

const chartData = [
  { day: '周一', value: 42 },
  { day: '周二', value: 58 },
  { day: '周三', value: 50 },
  { day: '周四', value: 72 },
  { day: '周五', value: 66 },
  { day: '周六', value: 84 },
  { day: '周日', value: 78 },
]

const tasks = [
  { title: '审核企业认证资料', meta: '12 条待处理', status: '高优先级' },
  { title: '配置本月营销活动', meta: '今天 18:00 截止', status: '进行中' },
  { title: '检查支付回调失败订单', meta: '3 笔异常订单', status: '需复核' },
]

const orderStats = [
  { label: '待付款', value: 24 },
  { label: '待发货', value: 68 },
  { label: '退款中', value: 7 },
  { label: '已完成', value: 920 },
]

const settings = [
  { name: '登录安全', description: '开启双重验证与异常登录提醒', enabled: true },
  { name: '消息通知', description: '站内信、邮件和短信通知配置', enabled: true },
  { name: '接口审计', description: '记录关键接口访问与数据变更', enabled: false },
]

const users = [
  {
    name: '陈晓雨',
    role: '运营经理',
    department: '增长中心',
    status: '启用',
    orders: 238,
    amount: '¥42,600',
  },
  {
    name: '林嘉航',
    role: '渠道负责人',
    department: '销售部',
    status: '启用',
    orders: 184,
    amount: '¥31,240',
  },
  {
    name: '王若楠',
    role: '客服主管',
    department: '服务中心',
    status: '待审核',
    orders: 92,
    amount: '¥12,860',
  },
  {
    name: '赵一鸣',
    role: '财务专员',
    department: '财务部',
    status: '停用',
    orders: 18,
    amount: '¥2,410',
  },
]

const filters = ['全部', '启用', '待审核', '停用']

export function HomePage() {
  const [activeFilter, setActiveFilter] = useState('全部')

  const filteredUsers = useMemo(() => {
    if (activeFilter === '全部') {
      return users
    }

    return users.filter((user) => user.status === activeFilter)
  }, [activeFilter])

  return (
    <div className="dashboard-page" id="dashboard">
      <section className="dashboard-hero">
        <div>
          <p className="dashboard-eyebrow">实时概览</p>
          <h2>业务运营工作台</h2>
          <p>集中查看核心指标、待办任务、用户状态和近期交易表现。</p>
        </div>
        <div className="dashboard-hero__actions">
          <Button variant="secondary">导出报表</Button>
          <Button>新建任务</Button>
        </div>
      </section>

      <section className="metric-grid" aria-label="核心指标">
        {metrics.map((metric) => (
          <article className={`metric-card metric-card--${metric.tone}`} key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
            <small>{metric.change}</small>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">
        <article className="panel panel--wide" id="reports">
          <div className="panel__header">
            <div>
              <h3>交易趋势</h3>
              <p>近 7 天成交额变化</p>
            </div>
            <span className="panel__tag">周报</span>
          </div>
          <div className="trend-chart">
            {chartData.map((item) => (
              <div className="trend-chart__item" key={item.day}>
                <div className="trend-chart__bar" style={{ height: `${item.value}%` }} />
                <span>{item.day}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel__header">
            <div>
              <h3>待办任务</h3>
              <p>需要今天完成的事项</p>
            </div>
          </div>
          <div className="task-list">
            {tasks.map((task) => (
              <div className="task-item" key={task.title}>
                <div>
                  <strong>{task.title}</strong>
                  <span>{task.meta}</span>
                </div>
                <em>{task.status}</em>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="panel" id="users">
        <div className="panel__header panel__header--table">
          <div>
            <h3>用户管理</h3>
            <p>查看成员状态、业绩和基础信息</p>
          </div>
          <div className="filter-tabs" aria-label="用户状态筛选">
            {filters.map((filter) => (
              <button
                className={filter === activeFilter ? 'is-active' : ''}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="data-table" role="region" aria-label="用户列表">
          <table>
            <thead>
              <tr>
                <th>姓名</th>
                <th>角色</th>
                <th>部门</th>
                <th>状态</th>
                <th>订单数</th>
                <th>成交额</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.name}>
                  <td>
                    <strong>{user.name}</strong>
                  </td>
                  <td>{user.role}</td>
                  <td>{user.department}</td>
                  <td>
                    <span className={`status-pill status-pill--${user.status}`}>
                      {user.status}
                    </span>
                  </td>
                  <td>{user.orders}</td>
                  <td>{user.amount}</td>
                  <td>
                    <button className="table-action" type="button">
                      查看
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="dashboard-grid">
        <article className="panel" id="orders">
          <div className="panel__header">
            <div>
              <h3>订单中心</h3>
              <p>按状态快速查看订单处理压力</p>
            </div>
          </div>
          <div className="order-grid">
            {orderStats.map((item) => (
              <div className="order-card" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </article>

        <article className="panel" id="settings">
          <div className="panel__header">
            <div>
              <h3>系统设置</h3>
              <p>常用系统能力开关</p>
            </div>
          </div>
          <div className="setting-list">
            {settings.map((item) => (
              <div className="setting-item" key={item.name}>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.description}</span>
                </div>
                <span className={item.enabled ? 'switch is-on' : 'switch'} aria-hidden="true">
                  <span />
                </span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  )
}
