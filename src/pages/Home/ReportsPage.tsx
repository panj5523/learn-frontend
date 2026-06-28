import { chartData, metrics } from './data'

export function ReportsPage() {
  return (
    <div className="dashboard-page">
      <section className="panel panel--wide">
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
      </section>

      <section className="metric-grid" aria-label="报表摘要">
        {metrics.map((metric) => (
          <article className={`metric-card metric-card--${metric.tone}`} key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
            <small>{metric.change}</small>
          </article>
        ))}
      </section>
    </div>
  )
}
