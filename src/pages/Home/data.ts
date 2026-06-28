export const metrics = [
  { label: '今日成交额', value: '¥128,430', change: '+12.8%', tone: 'blue' },
  { label: '新增用户', value: '1,284', change: '+8.2%', tone: 'green' },
  { label: '待处理工单', value: '36', change: '-4.1%', tone: 'amber' },
  { label: '系统告警', value: '3', change: '需关注', tone: 'red' },
]

export const chartData = [
  { day: '周一', value: 42 },
  { day: '周二', value: 58 },
  { day: '周三', value: 50 },
  { day: '周四', value: 72 },
  { day: '周五', value: 66 },
  { day: '周六', value: 84 },
  { day: '周日', value: 78 },
]

export const tasks = [
  { title: '审核企业认证资料', meta: '12 条待处理', status: '高优先级' },
  { title: '配置本月营销活动', meta: '今天 18:00 截止', status: '进行中' },
  { title: '检查支付回调失败订单', meta: '3 笔异常订单', status: '需复核' },
]

export const orderStats = [
  { label: '待付款', value: 24 },
  { label: '待发货', value: 68 },
  { label: '退款中', value: 7 },
  { label: '已完成', value: 920 },
]

export const settings = [
  { name: '登录安全', description: '开启双重验证与异常登录提醒', enabled: true },
  { name: '消息通知', description: '站内信、邮件和短信通知配置', enabled: true },
  { name: '接口审计', description: '记录关键接口访问与数据变更', enabled: false },
]

export const users = [
  {
    name: '陈晓雪',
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

export const filters = ['全部', '启用', '待审核', '停用']
