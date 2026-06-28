import { Button } from '@/components/ui/Button'

import { metrics, tasks } from './data'

export function DashboardPage() {
  return (
    <div className="dashboard-page">
      <section className="dashboard-hero">
        <div>
          <p className="dashboard-eyebrow">实时概览</p>
          <h2>运营工作台</h2>
          <p>集中查看核心指标、待办任务、交易表现和系统状态。</p>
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

      <section className="panel">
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
      </section>
    </div>
  )
}
