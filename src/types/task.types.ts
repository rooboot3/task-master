export const TaskStatus = {
  TODO: '待处理',
  IN_PROGRESS: '进行中',
  DONE: '已完成'
} as const;

// 2. 推导出联合类型：'待处理' | '进行中' | '已完成'
export type TaskStatusType = typeof TaskStatus[keyof typeof TaskStatus];

export const TaskPriority = {
  HIGH: '高',
  MEDIUM: '中',
  LOW: '低'
} as const;

// 3. 推导出联合类型：'高' | '中' | '低'
export type TaskPriorityType = typeof TaskPriority[keyof typeof TaskPriority];

// 4. 在接口中使用这些类型
export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriorityType;  // 只能是 '高' | '中' | '低'
  status: TaskStatusType;      // 只能是 '待处理' | '进行中' | '已完成'
  createdAt: Date;
}
