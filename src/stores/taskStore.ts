import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { Task, TaskPriorityType,  TaskStatusType} from '../types/task.types'
import { TaskStatus, } from '../types/task.types'
import { fetchTasks, addTaskApi, deleteTaskApi, updateTaskStatusApi } from '../api/taskApi'

export const useTaskStore = defineStore('task', () => {
  // 1. 状态 - 初始为空数组
  const tasks = ref<Task[]>([])
  const loading = ref(false)

  // 2. 初始化：从后端获取数据
  const initTasks = async () => {
    console.log('开始请求数据...')
    loading.value = true
    try {
      const res = await fetchTasks()
      console.log('API返回的数据：', res.data)
      if (res.data.code === 200) {
        tasks.value = res.data.data.map((t: any) => ({
          ...t,
          createdAt: new Date(t.createdAt)
        }))
        console.log('处理后的任务：', tasks.value)
      }
    } catch (error) {
      console.error('获取任务失败', error)
    } finally {
      loading.value = false
    }
  }

  // 3. 添加任务
  const addTask = async (title: string, priority: TaskPriorityType) => {
  try {
    const res = await addTaskApi(title, priority)
    console.log('添加任务API返回：', res.data)
    if (res.data.code === 200) {
      const newTask = {
        id: res.data.data.id,
        title: res.data.data.title,
        priority: res.data.data.priority,
        status: res.data.data.status,
        createdAt: new Date(res.data.data.createdAt)  // 字符串转 Date
      }
      tasks.value.push(newTask)
      console.log('转换后的新任务：', newTask)
    }
  } catch (error) {
    console.error('添加任务失败', error)
    alert('添加失败，请重试')
  }
}

  // 4. 删除任务
  const deleteTask = async (id: string) => {
    if (!confirm('确定要删除这个任务吗？')) return
    
    try {
      const res = await deleteTaskApi(id)
      if (res.data.code === 200) {
        tasks.value = tasks.value.filter(task => task.id !== id)
      }
    } catch (error) {
      console.error('删除任务失败', error)
      alert('删除失败，请重试')
    }
  }

  // 5. 切换任务状态
  const toggleTaskStatus = async (id: string) => {
    const task = tasks.value.find(t => t.id === id)
    if (!task) return

    let newStatus: TaskStatusType
    if (task.status === TaskStatus.TODO) {
      newStatus = TaskStatus.IN_PROGRESS
    } else if (task.status === TaskStatus.IN_PROGRESS) {
      newStatus = TaskStatus.DONE
    } else {
      newStatus = TaskStatus.TODO
    }

    const oldStatus = task.status
    task.status = newStatus

    try {
      await updateTaskStatusApi(id, newStatus)
    } catch (error) {
      task.status = oldStatus
      console.error('更新状态失败', error)
      alert('更新失败，请重试')
    }
  }

  // 6. 计算属性
  const todoTasks = computed(() => 
    tasks.value.filter(t => t.status === TaskStatus.TODO)
  )

  const inProgressTasks = computed(() => 
    tasks.value.filter(t => t.status === TaskStatus.IN_PROGRESS)
  )

  const doneTasks = computed(() => 
    tasks.value.filter(t => t.status === TaskStatus.DONE)
  )

  return {
    tasks,
    loading,
    todoTasks,
    inProgressTasks,
    doneTasks,
    initTasks,
    addTask,
    deleteTask,
    toggleTaskStatus
  }
})