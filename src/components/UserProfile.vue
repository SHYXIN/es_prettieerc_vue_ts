<template>
  <div class="card user-profile">
    <h2>用户资料</h2>
    <div class="profile-info">
      <p><strong>ID:</strong> {{ user.id }}</p>
      <p><strong>姓名:</strong> {{ user.name }}</p>
      <p><strong>邮箱:</strong> {{ user.email }}</p>
    </div>
    <div class="edit-section">
      <h3>编辑资料</h3>
      <div class="form-group">
        <label for="name">姓名:</label>
        <input
          type="text"
          id="name"
          v-model="editForm.name"
          placeholder="输入姓名"
        />
      </div>
      <div class="form-group">
        <label for="email">邮箱:</label>
        <input
          type="email"
          id="email"
          v-model="editForm.email"
          placeholder="输入邮箱"
        />
      </div>
      <button @click="updateProfile" class="update-btn">更新资料</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'

// 演示复杂类型定义
interface User {
  id: number
  name: string
  email: string
}

interface EditForm {
  name: string
  email: string
}

// 演示 Props
const props = defineProps<{
  user: User
}>()

// 演示事件定义
const emit = defineEmits<{
  (e: 'update-user', user: Partial<User>): void
}>()

// 演示表单数据
const editForm = reactive<EditForm>({
  name: props.user.name,
  email: props.user.email
})

// 演示 Watch 监听
watch(
  () => props.user,
  newUser => {
    editForm.name = newUser.name
    editForm.email = newUser.email
  },
  { deep: true }
)

// 演示表单提交
const updateProfile = () => {
  emit('update-user', {
    name: editForm.name,
    email: editForm.email
  })
}
</script>

<style scoped>
.user-profile {
  margin: 2rem 0;
  background: var(--surface-color);
  border-radius: 8px;
  padding: 2rem;
  text-align: left;
  border: 1px solid var(--border-color);
}

.profile-info {
  margin: 1rem 0;
  padding: 1rem;
  background: var(--surface-color);
  border-radius: 4px;
  border: 1px solid var(--border-color);
}

.edit-section {
  margin: 2rem 0;
}

.form-group {
  margin: 1rem 0;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  font-size: 1rem;
  background-color: var(--background-color);
  color: var(--text-color);
}

.update-btn {
  background-color: #646cff;
  color: white;
  border: none;
  padding: 0.7rem 1.5rem;
  font-size: 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.update-btn:hover {
  background-color: #535bf2;
}
</style>
