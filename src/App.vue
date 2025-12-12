<template>
  <div>
    <button class="theme-toggle-btn" @click="toggleTheme" aria-label="切换主题">
      <span v-if="theme === 'light'">🌙</span>
      <span v-else>☀️</span>
    </button>
    <h1>ESLint + Prettier + TypeScript + Vue3 Template</h1>
    <p class="description">
      这是一个完整的前端工程化项目模板，展示了如何使用
      ESLint、Prettier、TypeScript 和 Vue3 进行协同开发。
    </p>

    <Counter :initialCount="0" />
    <UserProfile :user="currentUser" @update-user="updateUser" />

    <div class="features">
      <h2>核心特性</h2>
      <ul>
        <li><strong>ESLint</strong>: 代码质量检查</li>
        <li><strong>Prettier</strong>: 代码格式统一</li>
        <li><strong>TypeScript</strong>: 类型安全</li>
        <li><strong>Vue3</strong>: 响应式框架</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import Counter from './components/Counter.vue'
import UserProfile from './components/UserProfile.vue'
import { useTheme } from './composables/useTheme'

// 使用主题组合式函数
const { theme, toggleTheme } = useTheme()

// 演示 TypeScript 接口
interface User {
  id: number
  name: string
  email: string
}

// 演示响应式数据
const currentUser = reactive<User>({
  id: 1,
  name: '张三',
  email: 'zhangsan@example.com'
})

// 演示事件处理
const updateUser = (user: Partial<User>) => {
  Object.assign(currentUser, user)
}
</script>

<style scoped>
.description {
  font-size: 1.1em;
  margin-bottom: 2rem;
  color: var(--secondary-text);
}

.theme-toggle-btn {
  position: fixed;
  top: 20px;
  right: 20px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  padding: 0;
  background-color: var(--surface-color);
  border: 1px solid var(--border-color);
  cursor: pointer;
  transition: all 0.3s ease;
}

.theme-toggle-btn:hover {
  transform: scale(1.1);
  background-color: var(--primary-color);
  color: white;
}

.features {
  margin-top: 3rem;
  text-align: left;
  background: var(--surface-color);
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid var(--border-color);
}

.features h2 {
  text-align: center;
  margin-bottom: 1rem;
}

.features ul {
  list-style: none;
  padding: 0;
}

.features li {
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--border-color);
}

.features li:last-child {
  border-bottom: none;
}

.features strong {
  color: var(--primary-color);
}
</style>
