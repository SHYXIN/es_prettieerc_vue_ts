import { ref, onMounted, onBeforeUnmount } from 'vue'

type Theme = 'light' | 'dark'

export function useTheme() {
  const theme = ref<Theme>('light')

  // 初始化主题
  const initTheme = () => {
    // 尝试从localStorage获取保存的主题
    const savedTheme = localStorage.getItem('theme') as Theme | null
    
    if (savedTheme) {
      // 如果有保存的主题，使用它
      theme.value = savedTheme
    } else {
      // 否则检测系统偏好
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      theme.value = prefersDark ? 'dark' : 'light'
    }
    
    // 应用主题
    applyTheme(theme.value)
  }

  // 应用主题到DOM
  const applyTheme = (newTheme: Theme) => {
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  // 切换主题
  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    applyTheme(theme.value)
    localStorage.setItem('theme', theme.value)
  }

  // 监听系统主题变化
  const handleSystemThemeChange = (e: MediaQueryListEvent) => {
    if (!localStorage.getItem('theme')) {
      // 只有在用户没有手动设置主题时才跟随系统变化
      theme.value = e.matches ? 'dark' : 'light'
      applyTheme(theme.value)
    }
  }

  onMounted(() => {
    initTheme()
    
    // 添加系统主题变化监听
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    mediaQuery.addEventListener('change', handleSystemThemeChange)
  })

  onBeforeUnmount(() => {
    // 移除系统主题变化监听
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    mediaQuery.removeEventListener('change', handleSystemThemeChange)
  })

  return {
    theme,
    toggleTheme
  }
}
