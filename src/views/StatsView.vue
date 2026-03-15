<template>
  <div class="max-w-4xl mx-auto px-4 py-6">
    <!-- 头部 -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-800">数据统计</h1>
      <p class="text-sm text-gray-500 mt-1">任务完成情况一览</p>
    </div>

    <!-- 统计卡片网格 -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <!-- 总任务 -->
      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div class="text-gray-400 text-sm mb-1">总任务</div>
        <div class="text-3xl font-bold text-gray-800">{{ store.tasks.length }}</div>
      </div>

      <!-- 待处理 -->
      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div class="text-gray-400 text-sm mb-1">待处理</div>
        <div class="text-3xl font-bold text-blue-500">{{ store.todoTasks.length }}</div>
      </div>

      <!-- 进行中 -->
      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div class="text-gray-400 text-sm mb-1">进行中</div>
        <div class="text-3xl font-bold text-yellow-500">{{ store.inProgressTasks.length }}</div>
      </div>

      <!-- 已完成 -->
      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div class="text-gray-400 text-sm mb-1">已完成</div>
        <div class="text-3xl font-bold text-green-500">{{ store.doneTasks.length }}</div>
      </div>
    </div>

    <!-- 进度条卡片 -->
    <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h2 class="text-lg font-semibold text-gray-800 mb-4">优先级分布</h2>
      
      <!-- 高优先级 -->
      <div class="mb-4">
        <div class="flex justify-between text-sm mb-1">
          <span class="text-gray-600">🔥 高</span>
          <span class="font-medium">{{ highCount }}个</span>
        </div>
        <div class="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div 
            class="h-full bg-red-500 rounded-full transition-all duration-500"
            :style="{ width: highPercentage + '%' }"
          ></div>
        </div>
      </div>

      <!-- 中优先级 -->
      <div class="mb-4">
        <div class="flex justify-between text-sm mb-1">
          <span class="text-gray-600">📊 中</span>
          <span class="font-medium">{{ mediumCount }}个</span>
        </div>
        <div class="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div 
            class="h-full bg-yellow-500 rounded-full transition-all duration-500"
            :style="{ width: mediumPercentage + '%' }"
          ></div>
        </div>
      </div>

      <!-- 低优先级 -->
      <div class="mb-4">
        <div class="flex justify-between text-sm mb-1">
          <span class="text-gray-600">⏳ 低</span>
          <span class="font-medium">{{ lowCount }}个</span>
        </div>
        <div class="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div 
            class="h-full bg-green-500 rounded-full transition-all duration-500"
            :style="{ width: lowPercentage + '%' }"
          ></div>
        </div>
      </div>

      <!-- 完成度总览 -->
      <div class="mt-6 pt-4 border-t border-gray-100">
        <div class="flex justify-between text-sm mb-2">
          <span class="text-gray-600">整体完成度</span>
          <span class="font-medium">{{ completionRate }}%</span>
        </div>
        <div class="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
          <div 
            class="h-full bg-green-500 rounded-full transition-all duration-500"
            :style="{ width: completionRate + '%' }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTaskStore } from '../stores/taskStore'
import { TaskPriority } from '../types/task.types'

const store = useTaskStore()

// 各优先级数量
const highCount = computed(() => 
  store.tasks.filter(t => t.priority === TaskPriority.HIGH).length
)
const mediumCount = computed(() => 
  store.tasks.filter(t => t.priority === TaskPriority.MEDIUM).length
)
const lowCount = computed(() => 
  store.tasks.filter(t => t.priority === TaskPriority.LOW).length
)

// 百分比（避免除以0）
const total = computed(() => store.tasks.length || 1)

const highPercentage = computed(() => 
  Math.round((highCount.value / total.value) * 100)
)
const mediumPercentage = computed(() => 
  Math.round((mediumCount.value / total.value) * 100)
)
const lowPercentage = computed(() => 
  Math.round((lowCount.value / total.value) * 100)
)

// 完成度
const completionRate = computed(() => 
  Math.round((store.doneTasks.length / total.value) * 100)
)
console.log('StatsView 加载，任务数量：', store.tasks.length)
console.log('所有任务：', store.tasks)
</script>