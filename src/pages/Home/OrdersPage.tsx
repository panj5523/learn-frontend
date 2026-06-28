import { orderStats } from './data'

export function OrdersPage() {
  return (
    <section className="panel">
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
    </section>
  )
}
