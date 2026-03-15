import axios from 'axios'
import type { Task, TaskPriorityType, TaskStatusType } from '../types/task.types'

// 创建 axios 实例
const request = axios.create({
  baseURL: '/api',  // 所有请求前面自动加 /api
  timeout: 5000
})

// 获取所有任务
export const fetchTasks = () => {
  console.log('🚀 正在请求: /api/tasks')
  return request.get<{
    code: number
    message: string
    data: Task[]
  }>('/tasks')
}

// 添加任务
export const addTaskApi = (title: string, priority: TaskPriorityType) => {
  console.log('🚀 正在请求: /api/tasks/add', { title, priority })
  return request.post<{
    code: number
    message: string
    data: Task
  }>('/tasks/add', {
    title,
    priority
  })
}

// 删除任务
export const deleteTaskApi = (id: string) => {
  console.log('🚀 正在请求: /api/tasks/' + id)
  return request.delete(`/tasks/${id}`)
}

// 更新任务状态
export const updateTaskStatusApi = (id: string, status: TaskStatusType) => {
  console.log('🚀 正在请求: /api/tasks/' + id, { status })
  return request.put(`/tasks/${id}`, { status })
}