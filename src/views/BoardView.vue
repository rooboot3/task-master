<template>
  <div class="max-w-7xl mx-auto px-4 py-6">
    <!-- 头部 -->
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">任务看板</h1>
      <div class="text-sm text-gray-500">
        最后更新: {{ new Date().toLocaleTimeString() }}
      </div>
    </div>
    
    <!-- 添加任务卡片 -->
    <div class="bg-white rounded-xl shadow-sm p-4 mb-6 border border-gray-100">
      <div class="flex items-center gap-3">
        <input 
          v-model="newTaskTitle" 
          type="text" 
          placeholder="输入任务标题..."
          class="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          @keyup.enter="handleAddTask"
        />
        <select 
          v-model="newTaskPriority"
          class="w-28 px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
        >
          <option value="高">🔥 高</option>
          <option value="中">📊 中</option>
          <option value="低">⏳ 低</option>
        </select>
        <button 
          @click="handleAddTask"
          class="px-6 py-2.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium shadow-sm hover:shadow-md flex items-center gap-2"
        >
          <span class="text-lg">+</span>
          添加任务
        </button>
      </div>
    </div>

    <!-- 加载状态 -->
    <div v-if="store.loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-green-500"></div>
      <p class="mt-2 text-gray-500">加载中...</p>
    </div>

    <!-- 三列看板 -->
    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-5">
      <!-- 待处理列 -->
      <div class="bg-gray-50 rounded-xl p-4 border border-gray-100">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 bg-blue-500 rounded-full"></span>
            <h2 class="font-semibold text-gray-700">待处理</h2>
          </div>
          <span class="bg-blue-100 text-blue-600 px-2.5 py-1 rounded-full text-xs font-medium">
            {{ store.todoTasks.length }}
          </span>
        </div>
        <div class="space-y-3 min-h-[200px]">
          <TaskCard 
            v-for="task in store.todoTasks" 
            :key="task.id" 
            :task="task" 
            @delete="store.deleteTask"
            @toggle="store.toggleTaskStatus"
          />
          <div v-if="store.todoTasks.length === 0" class="text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-200 rounded-lg">
            暂无待处理任务
          </div>
        </div>
      </div>

      <!-- 进行中列 -->
      <div class="bg-gray-50 rounded-xl p-4 border border-gray-100">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 bg-yellow-500 rounded-full"></span>
            <h2 class="font-semibold text-gray-700">进行中</h2>
          </div>
          <span class="bg-yellow-100 text-yellow-600 px-2.5 py-1 rounded-full text-xs font-medium">
            {{ store.inProgressTasks.length }}
          </span>
        </div>
        <div class="space-y-3 min-h-[200px]">
          <TaskCard 
            v-for="task in store.inProgressTasks" 
            :key="task.id" 
            :task="task" 
            @delete="store.deleteTask"
            @toggle="store.toggleTaskStatus"
          />
          <div v-if="store.inProgressTasks.length === 0" class="text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-200 rounded-lg">
            暂无进行中任务
          </div>
        </div>
      </div>

      <!-- 已完成列 -->
      <div class="bg-gray-50 rounded-xl p-4 border border-gray-100">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 bg-green-500 rounded-full"></span>
            <h2 class="font-semibold text-gray-700">已完成</h2>
          </div>
          <span class="bg-green-100 text-green-600 px-2.5 py-1 rounded-full text-xs font-medium">
            {{ store.doneTasks.length }}
          </span>
        </div>
        <div class="space-y-3 min-h-[200px]">
          <TaskCard 
            v-for="task in store.doneTasks" 
            :key="task.id" 
            :task="task" 
            @delete="store.deleteTask"
            @toggle="store.toggleTaskStatus"
          />
          <div v-if="store.doneTasks.length === 0" class="text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-200 rounded-lg">
            暂无已完成任务
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useTaskStore } from '../stores/taskStore'
import {type TaskPriorityType, TaskPriority } from '../types/task.types'
import TaskCard from '../components/TaskCard.vue'

const store = useTaskStore()

// 表单绑定变量
const newTaskTitle = ref('')
const newTaskPriority = ref('中')

onMounted(() => {
  store.initTasks()
})

const handleAddTask = () => {
  if (!newTaskTitle.value.trim()) {
    alert('请输入任务标题')
    return
  }

  // 字符串转枚举
  let priorityEnum: TaskPriorityType
  if (newTaskPriority.value === '高') {
    priorityEnum = TaskPriority.HIGH
  } else if (newTaskPriority.value === '中') {
    priorityEnum = TaskPriority.MEDIUM
  } else {
    priorityEnum = TaskPriority.LOW
  }

  store.addTask(newTaskTitle.value, priorityEnum)
  
  // 清空表单
  newTaskTitle.value = ''
  newTaskPriority.value = '中'
}
</script>