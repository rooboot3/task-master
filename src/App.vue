<template>
  <div>
    <!-- 导航菜单 -->
    <nav class="nav">
      <router-link to="/" class="nav-link" active-class="active">看板</router-link>
      <router-link to="/stats" class="nav-link" active-class="active">统计</router-link>
    </nav>

    <!-- 路由出口：当前页面的内容会显示在这里 -->
    <router-view />
  </div>
</template>

<script setup lang="ts">
// App.vue 现在只负责导航和布局
// 所有业务逻辑都移到了 views/ 目录下的页面组件中
</script>

<style scoped>
.nav {
  background-color: white;
  padding: 16px 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.nav-link {
  color: #666;
  text-decoration: none;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all 0.2s;
}

.nav-link:hover {
  background-color: #f0f0f0;
}

.nav-link.active {
  color: #42b883;
  background-color: #e8f7f0;
}
</style>