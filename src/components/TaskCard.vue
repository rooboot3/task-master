<template>
  <div 
    class="bg-white rounded-lg shadow-md p-4 mb-3 border-l-4 transition-all hover:shadow-lg"
    :class="{
      'border-l-red-500': task.priority === '高',
      'border-l-yellow-500': task.priority === '中',
      'border-l-green-500': task.priority === '低',
      'opacity-70': task.status === '已完成'
    }"
  >
    <!-- 标题行：复选框 + 标题 + 删除按钮（强制一行） -->
    <div class="flex items-start w-full">
      <!-- 复选框（固定位置） -->
      <div class="flex-shrink-0 mt-0.5">
        <input 
          type="checkbox" 
          class="w-4 h-4 accent-green-500"
          :checked="task.status === '已完成'"
          @change="toggleStatus"
        />
      </div>
      
      <!-- 标题（不换行，超出显示省略号） -->
      <div class="flex-1 min-w-0 mx-2">
        <span class="block text-gray-800 truncate" 
              :class="{ 'line-through text-gray-400': task.status === '已完成' }">
          {{ task.title }}
        </span>
      </div>
      
      <!-- 删除按钮（永远在最右边） -->
      <div class="flex-shrink-0">
        <button 
          class="text-gray-400 hover:text-red-500 text-xl leading-none w-6 h-6 flex items-center justify-center"
          @click="handleDelete"
        >×</button>
      </div>
    </div>

    <!-- 标签区域（上下排列） -->
    <div class="mt-3 space-y-1.5">
      <!-- 优先级标签 -->
      <div class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs"
           :class="{
             'bg-red-100 text-red-700': task.priority === '高',
             'bg-yellow-100 text-yellow-700': task.priority === '中',
             'bg-green-100 text-green-700': task.priority === '低'
           }">
        <span class="w-2 h-2 rounded-full" :class="{
          'bg-red-500': task.priority === '高',
          'bg-yellow-500': task.priority === '中',
          'bg-green-500': task.priority === '低'
        }"></span>
        {{ task.priority }}优先级
      </div>

      <!-- 状态标签 -->
      <div class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs"
           :class="{
             'bg-gray-100 text-gray-700': task.status === '待处理',
             'bg-blue-100 text-blue-700': task.status === '进行中',
             'bg-green-100 text-green-700': task.status === '已完成'
           }">
        <span class="w-2 h-2 rounded-full" :class="{
          'bg-gray-500': task.status === '待处理',
          'bg-blue-500': task.status === '进行中',
          'bg-green-500': task.status === '已完成'
        }"></span>
        {{ task.status }}
      </div>

      <!-- 时间 -->
      <div class="text-xs text-gray-400 flex items-center gap-1">
        <span class="text-sm leading-none">🕒</span>
        {{ task.createdAt.toLocaleString() }}
      </div>
    </div>

    <!-- 描述（如果有） -->
    <p v-if="task.description" class="mt-2 text-sm text-gray-600 bg-gray-50 p-2 rounded border border-gray-100">
      {{ task.description }}
    </p>
  </div>
</template>

<script setup lang="ts">
import type { Task } from '../types/task.types'

const props = defineProps<{
  task: Task
}>()

const emit = defineEmits<{
  (e: 'delete', id: string): void
  (e: 'toggle', id: string): void
}>()

const handleDelete = () => {
  emit('delete', props.task.id)
}

const toggleStatus = () => {
  emit('toggle', props.task.id)
}
</script>