<template>
  <aside :class="['sidebar', { 'sidebar-collapsed': isCollapsed }]">
    <div class="sidebar-header">
      <div class="sidebar-title">
        <h2 :class="{ 'collapsed-text': isCollapsed }">法律助手</h2>
        <button 
          class="btn-icon sidebar-toggle"
          @click="$emit('toggle-sidebar')"
          aria-label="切换侧边栏"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 12h18M3 6h18M3 18h18"/>
          </svg>
        </button>
      </div>
      <button 
        class="btn btn-primary new-chat-btn"
        @click="startNewChat"
        :class="{ 'collapsed-btn': isCollapsed }"
        aria-label="新建对话"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 5v14M5 12h14"/>
        </svg>
        <span v-if="!isCollapsed">新对话</span>
      </button>
    </div>
    
    <div class="sidebar-content" :class="{ 'hidden-content': isCollapsed }">
      <ConversationList 
        :conversations="conversations"
        :active-conversation-id="activeConversationId"
        @select-conversation="handleSelectConversation"
        @delete-conversation="deleteConversation"
        :is-collapsed="isCollapsed"
      />
    </div>

    <div class="sidebar-footer">
      <div class="sidebar-actions" :class="{ 'collapsed-actions': isCollapsed }">
        <button class="btn-icon" title="设置" aria-label="设置">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="3"/>
            <path d="M12 1v6m0 6v6"/>
            <path d="M3 12h6m6 0h6"/>
          </svg>
        </button>
        <button class="btn-icon" title="帮助" aria-label="帮助">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
            <path d="M12 17h.01"/>
          </svg>
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import ConversationList from './ConversationList.vue'
import { useConversationStore } from '../../stores/chat.js'

defineProps({
  isCollapsed: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['toggle-sidebar', 'new-conversation', 'select-conversation'])

const conversationStore = useConversationStore()

const conversations = computed(() => conversationStore.conversations)
const activeConversationId = computed(() => conversationStore.currentConversationId)

function startNewChat() {
  // 进入新建未发送消息状态，不马上创建会话
  conversationStore.setCreatingNewConversation(true)
  emit('new-conversation')
}

function handleSelectConversation(conversationId) {
  conversationStore.setActiveConversation(conversationId)
  emit('select-conversation', conversationId)
}

function deleteConversation(conversationId) {
  conversationStore.deleteConversation(conversationId)
}
</script>

<style scoped>
.sidebar {
  width: 280px;
  height: 100vh;
  background-color: var(--sidebar-bg);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease;
  overflow: hidden;
  position: relative;
  z-index: 100;
}

.sidebar-collapsed {
  width: 64px;
}

.sidebar-header {
  padding: 16px;
  border-bottom: 1px solid var(--border-color);
  flex-shrink: 0;
}

.sidebar-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.sidebar-title h2 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-color);
  white-space: nowrap;
  transition: opacity 0.2s ease, width 0.2s ease;
}

.sidebar-toggle {
  color: var(--text-muted);
  cursor: pointer;
}

.collapsed-text {
  opacity: 0;
  width: 0;
  height: 0;
  overflow: hidden;
  pointer-events: none;
  user-select: none;
  transition: opacity 0.2s ease, width 0.2s ease;
}

.new-chat-btn {
  width: 100%;
  justify-content: center;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  transition: all 0.3s ease;
}

.collapsed-btn {
  justify-content: center !important;
  padding: 8px 0 !important;
}

.collapsed-btn span {
  display: none;
}

.sidebar-content {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
  transition: padding 0.3s ease;
}

/* 折叠时隐藏内容 */
.hidden-content {
  display: none !important;
}

.sidebar-footer {
  padding: 16px;
  border-top: 1px solid var(--border-color);
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: padding 0.3s ease;
}

.sidebar-actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  transition: justify-content 0.3s ease;
}

.sidebar-collapsed .sidebar-actions {
  justify-content: center;
  gap: 4px;
}

@media (max-width: 768px) {
  .sidebar {
    width: 280px;
    box-shadow: var(--shadow-lg);
  }
  
  .sidebar-collapsed {
    width: 0;
  }
}
</style>
