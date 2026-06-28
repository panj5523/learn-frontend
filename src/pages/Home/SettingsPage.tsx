import { settings } from './data'

export function SettingsPage() {
  return (
    <section className="panel">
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
    </section>
  )
}
