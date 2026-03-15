import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'  // 导入路由
import App from './App.vue'
import './style.css'
// 完整的 Mock 配置
if (import.meta.env.DEV) {
  // @ts-ignore
  import('mockjs').then((Mock: any) => {
    console.log('✅ Mock 开始配置...')
    
    // 1. 获取任务列表
    Mock.mock(/\/api\/tasks$/, 'get', {
      code: 200,
      message: 'success',
      'data|3-8': [
        {
          'id': '@id',
          'title': '@ctitle(4, 8)',
          'priority|1': ['高', '中', '低'],
          'status|1': ['待处理', '进行中', '已完成'],
          'createdAt': '@datetime'
        }
      ]
    })
    console.log('✅ Mock 接口: GET /api/tasks')

    // 2. 添加任务
    Mock.mock(/\/api\/tasks\/add$/, 'post', (options: any) => {
  const body = JSON.parse(options.body)
  // 直接用 Mock.mock 生成整个 data 对象
  const data = Mock.mock({
    id: '@id',
    title: body.title,
    priority: body.priority,
    status: '待处理',
    createdAt: '@datetime'
  })
  return {
    code: 200,
    message: '添加成功',
    data
  }
})
    // 3. 删除任务
    Mock.mock(/\/api\/tasks\/[^\/]+$/, 'delete', {
      code: 200,
      message: '删除成功'
    })
    console.log('✅ Mock 接口: DELETE /api/tasks/:id')

    // 4. 更新任务状态
    Mock.mock(/\/api\/tasks\/[^\/]+$/, 'put', (options: any) => {
      const body = JSON.parse(options.body)
      return {
        code: 200,
        message: '更新成功',
        data: {
          status: body.status
        }
      }
    })
    console.log('✅ Mock 接口: PUT /api/tasks/:id')
    
    // Mock 配置完成后，创建应用并注册路由
    const pinia = createPinia()
    const app = createApp(App)
    app.use(pinia)
    app.use(router)  // 注册路由
    app.mount('#app')
  })
} else {
  // 非开发环境直接启动
  const pinia = createPinia()
  const app = createApp(App)
  app.use(pinia)
  app.use(router)
  app.mount('#app')
}