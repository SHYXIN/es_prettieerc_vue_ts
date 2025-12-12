# ESLint + Prettier + TypeScript + Vue3 完整讲解项目模板

这是一个完整的前端工程化项目模板，展示了如何使用 ESLint、Prettier、TypeScript 和 Vue3 进行协同开发。

## 项目结构

```
├── src/                     # 源代码目录
│   ├── components/          # Vue 组件目录
│   │   ├── Counter.vue      # 计数器组件（演示 TypeScript 使用）
│   │   └── UserProfile.vue  # 用户资料组件（演示复杂类型和事件）
│   ├── App.vue              # 根组件
│   ├── main.ts              # 应用入口
│   └── style.css            # 全局样式
├── .eslintrc.cjs            # ESLint 配置文件
├── .gitignore               # Git 忽略文件配置
├── .prettierrc              # Prettier 配置文件
├── .prettierignore          # Prettier 忽略文件配置
├── index.html               # HTML 入口文件
├── package.json             # 项目依赖和脚本配置
├── tsconfig.json            # TypeScript 基础配置
├── tsconfig.app.json        # 应用源代码 TypeScript 配置
├── tsconfig.node.json       # Node.js 环境 TypeScript 配置
└── vite.config.ts           # Vite 构建配置
```

## 核心配置文件详解

### 1. package.json

```json
{
  "name": "eslint-prettier-typescript-vue3-template",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",           // 启动开发服务器
    "build": "vue-tsc && vite build",  // 构建生产版本
    "preview": "vite preview",  // 预览构建结果
    "lint": "eslint . --ext .vue,.js,.jsx,.cjs,.mjs,.ts,.tsx,.cts,.mts --fix --ignore-path .gitignore",  // ESLint 检查
    "format": "prettier --write src/**/*.{vue,js,ts,jsx,tsx}"  // Prettier 格式化
  },
  "dependencies": {
    "vue": "^3.3.4"          // Vue 3 核心依赖
  },
  "devDependencies": {
    // ESLint 相关依赖
    "eslint": "^8.49.0",
    "@vue/eslint-config-typescript": "^11.0.3",
    "@vue/eslint-config-prettier": "^8.0.0",
    "eslint-plugin-vue": "^9.17.0",
    "@rushstack/eslint-patch": "^1.3.3",
    // Prettier 相关依赖
    "prettier": "^3.0.3",
    // TypeScript 相关依赖
    "typescript": "~5.2.0",
    "vue-tsc": "^1.8.11",
    "@vue/tsconfig": "^0.4.0",
    // Vite 相关依赖
    "vite": "^4.4.9",
    "@vitejs/plugin-vue": "^4.4.0"
  }
}
```

### 2. tsconfig.json

```json
{
  "extends": "@vue/tsconfig/tsconfig.dom.json",  // 继承 Vue 官方 TypeScript 配置
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.tsx", "src/**/*.vue"],  // 包含的文件
  "compilerOptions": {
    "baseUrl": ".",  // 基础路径
    "paths": {
      "@/*": ["./src/*"]  // 路径别名，@ 指向 src 目录
    },
    "strict": true,  // 开启严格模式
    "noImplicitAny": true,  // 禁止隐式 any 类型
    "strictNullChecks": true,  // 严格空值检查
    "strictFunctionTypes": true,  // 严格函数类型检查
    "strictBindCallApply": true,  // 严格 bind/call/apply 检查
    "strictPropertyInitialization": true,  // 严格属性初始化检查
    "noImplicitThis": true,  // 禁止隐式 this
    "alwaysStrict": true,  // 总是使用严格模式
    "noUnusedLocals": true,  // 禁止未使用的局部变量
    "noUnusedParameters": true,  // 禁止未使用的参数
    "noFallthroughCasesInSwitch": true,  // 禁止 switch 语句中的 fallthrough
    "skipLibCheck": true  // 跳过库类型检查
  }
}
```

### 3. .eslintrc.cjs

```js
/* eslint-env node */
require('@rushstack/eslint-patch/modern-module-resolution')

module.exports = {
  root: true,  // 根配置，不再向上查找
  extends: [
    'plugin:vue/vue3-essential',  // Vue 3 核心规则
    'eslint:recommended',  // ESLint 推荐规则
    '@vue/eslint-config-typescript',  // Vue TypeScript 规则
    '@vue/eslint-config-prettier/skip-formatting'  // Prettier 集成，跳过格式化规则
  ],
  parserOptions: {
    ecmaVersion: 'latest'  // 使用最新的 ECMAScript 版本
  },
  rules: {
    // 自定义规则
    'vue/multi-word-component-names': 'off',  // 关闭组件名必须为多单词的规则
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',  // 生产环境警告 console
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off'  // 生产环境警告 debugger
  }
}
```

### 4. .prettierrc

```json
{
  "semi": false,  // 不使用分号
  "singleQuote": true,  // 使用单引号
  "tabWidth": 2,  // 缩进为 2 个空格
  "trailingComma": "none",  // 不使用 trailing comma
  "printWidth": 80,  // 每行最大长度为 80
  "endOfLine": "auto",  // 自动处理换行符
  "arrowParens": "avoid"  // 箭头函数只有一个参数时不使用括号
}
```

### 5. vite.config.ts

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],  // 使用 Vue 插件
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')  // 路径别名，与 TypeScript 配置保持一致
    }
  },
  server: {
    port: 3000,  // 开发服务器端口
    open: true  // 自动打开浏览器
  }
})
```

### 6. .gitignore

```
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
```

**作用**：指定Git应忽略的文件和目录，防止不必要的文件被提交到版本控制系统中。

**关键配置**：
- `node_modules/`：忽略依赖包目录
- `dist/` 和 `dist-ssr/`：忽略构建输出目录
- `*.log`：忽略日志文件
- `.vscode/*`：忽略VS Code配置文件（除了`extensions.json`）
- `*.local`：忽略本地环境配置文件

### 7. .prettierignore

```
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

# Environment variables
.env
.env.local
.env.*.local
```

**作用**：指定Prettier应忽略的文件和目录，防止不必要的文件被格式化。

**关键配置**：
- 包含与`.gitignore`相似的配置，忽略依赖、构建输出和编辑器配置
- 额外忽略了环境变量文件（`.env`相关文件）

### 8. tsconfig.node.json

```json
{
  "extends": "@vue/tsconfig/tsconfig.node.json",
  "include": ["vite.config.*", "vitest.config.*", "cypress.config.*", "playwright.config.*"],
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  }
}
```

**作用**：为Node.js环境下的TypeScript配置文件（如Vite配置）提供类型检查。

**关键配置**：
- `extends`: 继承Vue官方提供的Node.js TypeScript配置
- `include`: 指定需要类型检查的配置文件
- `composite`: 启用项目引用，提高TypeScript编译性能
- `moduleResolution": "bundler": 使用打包工具的模块解析策略

### 9. tsconfig.app.json

```json
{
  "extends": "@vue/tsconfig/tsconfig.dom.json",
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "types": ["vite/client"],

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true
  },
  "include": ["src/**/*.ts", "src/**/*.tsx", "src/**/*.vue"]
}
```

**作用**：为应用程序源代码提供TypeScript配置，与`tsconfig.node.json`分离，实现更精确的类型检查。

**关键配置**：
- `extends`: 继承Vue官方提供的DOM环境TypeScript配置
- `tsBuildInfoFile`: 指定TypeScript构建信息文件路径，提高增量编译性能
- `types": ["vite/client"]: 包含Vite客户端类型定义
- 启用了严格的类型检查规则，如`noUnusedLocals`、`noUnusedParameters`等

### 10. index.html

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ESLint + Prettier + TypeScript + Vue3 Template</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

**作用**：应用程序的HTML入口文件，是Vue应用挂载的基础。

**关键配置**：
- `<div id="app"></div>`: Vue应用的挂载点
- `<script type="module" src="/src/main.ts"></script>`: 引入TypeScript入口文件，使用ES模块语法
- `<meta name="viewport" content="width=device-width, initial-scale=1.0">`: 设置响应式视口

## ESLint vs Prettier vs TypeScript

### 1. ESLint
- **功能**：代码质量检查，发现潜在问题和错误
- **规则**：语法错误、变量未定义、代码风格等
- **集成**：与 Vue、TypeScript 深度集成
- **运行时机**：开发过程中、提交代码前、CI/CD 流程

### 2. Prettier
- **功能**：代码格式统一，确保团队代码风格一致
- **规则**：缩进、引号、分号、换行等
- **集成**：与 ESLint 协同工作，避免规则冲突
- **运行时机**：保存文件时、提交代码前

### 3. TypeScript
- **功能**：提供类型安全，减少运行时错误
- **规则**：类型检查、接口定义、泛型等
- **集成**：与 Vue 3 深度集成，支持组合式 API
- **运行时机**：开发过程中、构建过程中

### 4. 它们之间的关系
- **TypeScript** 负责类型安全，**ESLint** 负责代码质量，**Prettier** 负责代码格式
- ESLint 集成了 TypeScript 规则，检查 TypeScript 代码
- ESLint 与 Prettier 协同工作，Prettier 处理格式化，ESLint 处理其他代码质量问题
- Vue 3 提供了对 TypeScript 的原生支持，三者可以无缝集成

## Vue3 + TypeScript 最佳实践

### 1. 组件开发

```vue
<template>
  <div>
    <!-- 模板内容 -->
  </div>
</template>

<script setup lang="ts">
// 1. 定义 Props 类型
interface Props {
  title: string
  count?: number
}

// 2. 使用 defineProps 定义 Props
const props = withDefaults(defineProps<Props>(), {
  count: 0
})

// 3. 定义 Events 类型
const emit = defineEmits<{
  (e: 'update:count', value: number): void
  (e: 'click', event: MouseEvent): void
}>()

// 4. 响应式数据
const data = ref('')
const state = reactive({ name: '', age: 0 })

// 5. 计算属性
const fullName = computed(() => `${state.name} (${state.age})`)

// 6. Watch 监听
watch(
  () => props.count,
  (newCount) => {
    // 处理 count 变化
  }
)

// 7. 方法
const handleClick = () => {
  emit('click', new MouseEvent('click'))
}
</script>
```

### 2. 类型定义

```ts
// 1. 接口定义
interface User {
  id: number
  name: string
  email: string
  createdAt: Date
}

// 2. 类型别名
type Status = 'active' | 'inactive' | 'pending'

// 3. 泛型类型
interface Response<T> {
  data: T
  message: string
  code: number
}

// 4. 工具类型
type PartialUser = Partial<User>
```

### 3. 响应式数据

```ts
// 1. ref - 用于基本类型和引用类型
const count = ref(0)
const user = ref<User | null>(null)

// 2. reactive - 用于对象和数组
const state = reactive<{
  users: User[]
  loading: boolean
}>({
  users: [],
  loading: false
})

// 3. computed - 计算属性
const activeUsers = computed(() => state.users.filter(u => u.status === 'active'))
```

## VS Code 配置

### 1. 推荐插件

- **Volar** - Vue 3 官方扩展，提供语法高亮、智能提示等
- **TypeScript Vue Plugin (Volar)** - Vue TypeScript 支持
- **ESLint** - ESLint 扩展，实时检查代码
- **Prettier - Code formatter** - Prettier 扩展，自动格式化代码

### 2. 扩展推荐配置 (.vscode/extensions.json)

```json
{
  "recommendations": ["Vue.volar"]
}
```

**作用**：指定项目推荐的VS Code扩展，当团队成员打开项目时，VS Code会提示安装这些扩展，确保开发环境的一致性。

**关键配置**：
- `recommendations`: 推荐的扩展列表，格式为扩展ID

### 3. 工作区设置

在 `.vscode/settings.json` 中添加以下配置：

```json
{
  "editor.formatOnSave": true,  // 保存时自动格式化
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true  // 保存时自动修复 ESLint 问题
  },
  "eslint.validate": [
    "vue",
    "typescript",
    "javascript"
  ],
  "prettier.documentSelectors": [
    "**/*.vue",
    "**/*.ts",
    "**/*.js"
  ]
}
```

## 常见问题及解决方案

### 1. ESLint 与 Prettier 规则冲突

**问题**：ESLint 和 Prettier 对某些代码风格有不同的规则，导致冲突。

**解决方案**：使用 `@vue/eslint-config-prettier/skip-formatting` 扩展，让 ESLint 跳过 Prettier 处理的格式化规则。

### 2. TypeScript 编译错误

**问题**：TypeScript 报告编译错误，如类型不匹配、未定义属性等。

**解决方案**：
- 检查类型定义是否正确
- 使用类型断言（`as`）或可选链（`?.`）处理可能为 null/undefined 的值
- 确保所有属性都已正确初始化

### 3. 组件名必须为多单词

**问题**：ESLint 报告 `vue/multi-word-component-names` 错误。

**解决方案**：
- 将组件名改为多单词，如 `MyComponent.vue`
- 或在 ESLint 配置中关闭此规则：`'vue/multi-word-component-names': 'off'`

### 4. 未使用的变量或导入

**问题**：ESLint 报告 `no-unused-vars` 警告。

**解决方案**：
- 删除未使用的变量或导入
- 或使用 `// eslint-disable-next-line @typescript-eslint/no-unused-vars` 暂时禁用此规则

## 脚本命令

### 1. 开发服务器

```bash
npm run dev
```

启动开发服务器，默认端口为 3000，自动打开浏览器。

### 2. 构建生产版本

```bash
npm run build
```

构建生产版本，输出到 `dist` 目录。

### 3. 预览构建结果

```bash
npm run preview
```

预览构建结果，启动一个本地服务器。

### 4. ESLint 检查

```bash
npm run lint
```

运行 ESLint 检查，自动修复一些问题。

### 5. Prettier 格式化

```bash
npm run format
```

使用 Prettier 格式化 src 目录下的所有文件。

## 最佳实践

### 1. 代码风格

- 遵循 ESLint 和 Prettier 规则
- 使用 TypeScript 严格模式
- 组件名使用 PascalCase（如 `MyComponent`）
- 变量名使用 camelCase（如 `myVariable`）
- 常量名使用 UPPER_CASE（如 `MY_CONSTANT`）

### 2. 类型安全

- 为所有变量、函数、组件 Props 和 Events 添加类型
- 使用接口定义复杂类型
- 避免使用 `any` 类型
- 使用 `unknown` 类型代替 `any` 类型

### 3. 组件设计

- 组件职责单一
- 合理使用 Props 和 Events 进行组件通信
- 使用组合式 API 组织代码
- 提取可复用的逻辑到 composables

### 4. 开发流程

- 在开发过程中实时运行 ESLint 和 Prettier
- 提交代码前运行 `npm run lint` 和 `npm run format`
- 使用 Git Hooks 在提交前自动检查（如 husky + lint-staged）
- 定期更新依赖，保持工具链的最新状态

## 总结

这个项目模板展示了如何使用 ESLint、Prettier、TypeScript 和 Vue3 进行现代前端开发。通过合理配置这些工具，可以提高代码质量、减少错误、提高开发效率，同时保持代码风格的一致性。

建议在实际项目中：

1. 根据项目需求调整 ESLint 和 Prettier 规则
2. 制定团队代码规范，确保所有成员遵循相同的规则
3. 使用 Git Hooks 自动化检查流程
4. 定期进行代码审查，提高代码质量
5. 持续学习和更新工具链，保持技术栈的先进性

希望这个项目模板对你有所帮助！