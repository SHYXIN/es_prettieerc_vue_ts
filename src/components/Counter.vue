<template>
  <div class="card counter">
    <h2>计数器组件</h2>
    <p>
      当前计数: <span class="count">{{ count }}</span>
    </p>
    <div class="buttons">
      <button @click="increment">+1</button>
      <button @click="decrement">-1</button>
      <button @click="reset">重置</button>
    </div>
    <p class="info">这是一个使用 TypeScript 的 Vue3 组件</p>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// 演示 Props 类型定义
interface Props {
  initialCount?: number
}

// 演示 Props 默认值
const props = withDefaults(defineProps<Props>(), {
  initialCount: 0
})

// 演示响应式数据
const count = ref(props.initialCount)

// 演示计算属性
const isPositive = computed(() => count.value > 0)

// 演示方法
const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

const reset = () => {
  count.value = props.initialCount
}
</script>

<style scoped>
.counter {
  margin: 2rem 0;
  background: var(--surface-color);
  border-radius: 8px;
  padding: 2rem;
  border: 1px solid var(--border-color);
}

.count {
  font-size: 2rem;
  font-weight: bold;
  color: var(--primary-color);
}

.buttons {
  margin: 1rem 0;
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.info {
  font-size: 0.9rem;
  color: var(--secondary-text);
  margin-top: 1rem;
}
</style>
