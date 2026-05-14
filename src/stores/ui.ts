import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const sidebarCollapsed = ref(false)
  const activeWorkspace = ref('晨岚数据')

  const statusLabel = computed(() =>
    sidebarCollapsed.value ? '紧凑模式' : '舒展模式',
  )

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  return {
    activeWorkspace,
    sidebarCollapsed,
    statusLabel,
    toggleSidebar,
  }
})
