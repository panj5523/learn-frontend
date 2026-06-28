import { useMemo, useState } from 'react'

import { filters, users } from './data'

const statusClassNames: Record<string, string> = {
  启用: 'active',
  待审核: 'pending',
  停用: 'disabled',
}

export function UsersPage() {
  const [activeFilter, setActiveFilter] = useState('全部')

  const filteredUsers = useMemo(() => {
    if (activeFilter === '全部') {
      return users
    }

    return users.filter((user) => user.status === activeFilter)
  }, [activeFilter])

  return (
    <section className="panel">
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
                  <span className={`status-pill status-pill--${statusClassNames[user.status]}`}>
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
  )
}
