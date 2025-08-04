<template>
  <div 
    class="conversation-item"
    :class="{ 'active': isActive }"
    @click="handleClick"
    @mouseenter="showActions = true"
    @mouseleave="showActions = false"
    role="button"
    tabindex="0"
    @keydown.enter="handleClick"
    @keydown.space.prevent="handleClick"
  >
    <div class="conversation-content">
      <div class="conversation-title" :title="conversation.title || '新对话'">
        {{ conversation.title || '新对话' }}
      </div>
      <div class="conversation-preview" :title="lastMessage">
        {{ lastMessage }}
      </div>
      <div class="conversation-time">
        {{ formatTime(conversation.updatedAt) }}
      </div>
    </div>
    
    <div 
      class="conversation-actions"
      :class="{ 'show': showActions || isActive }"
    >
      <button 
        class="btn-icon action-btn"
        @click.stop="$emit('delete')"
        title="删除对话"
        aria-label="删除对话"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'

export default {
  name: 'ConversationItem',
  props: {
    conversation: {
      type: Object,
      required: true
    },
    isActive: {
      type: Boolean,
      default: false
    }
  },
  emits: ['click', 'delete'],
  setup(props, { emit }) {
    const showActions = ref(false)
    
    const lastMessage = computed(() => {
      if (!props.conversation.messages || props.conversation.messages.length === 0) {
        return '还没有消息'
      }
      const lastMsg = props.conversation.messages[props.conversation.messages.length - 1]
      return lastMsg.content.length > 50
        ? lastMsg.content.substring(0, 50) + '...'
        : lastMsg.content
    })
    
    const formatTime = (timestamp) => {
      if (!timestamp) return ''
      const date = new Date(timestamp)
      const now = new Date()
      const diffTime = now - date
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
      
      if (diffDays === 0) {
        return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
      } else if (diffDays === 1) {
        return '昨天'
      } else if (diffDays < 7) {
        return `${diffDays}天前`
      } else {
        return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
      }
    }

    function handleClick() {
      emit('click')
    }
    
    return {
      showActions,
      lastMessage,
      formatTime,
      handleClick
    }
  }
}
</script>

<style scoped>
.conversation-item {
  display: flex;
  align-items: flex-start;
  padding: 12px;
  border-radius: var(--border-radius);
  cursor: pointer;
  transition: background-color var(--transition-fast);
  position: relative;
  gap: 8px;
  outline: none;
}

.conversation-item:hover {
  background-color: var(--hover-color);
}

.conversation-item.active {
  background-color: var(--focus-color);
}

.conversation-item:focus-visible {
  outline: 2px solid var(--primary-color);
}

.conversation-content {
  flex: 1;
  min-width: 0;
}

.conversation-title {
  font-weight: 500;
  color: var(--text-color);
  font-size: 14px;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.conversation-preview {
  font-size: 12px;
  color: var(--text-muted);
  line-height: 1.4;
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.conversation-time {
  font-size: 11px;
  color: var(--text-light);
}

.conversation-actions {
  opacity: 0;
  transition: opacity var(--transition-fast);
  display: flex;
  align-items: center;
  gap: 4px;
}

.conversation-actions.show {
  opacity: 1;
}

.action-btn {
  width: 24px;
  height: 24px;
  padding: 0;
  color: var(--text-muted);
  background: transparent;
  border: none;
  cursor: pointer;
}

.action-btn:hover {
  color: var(--error-color);
  background-color: var(--hover-color);
}

@media (max-width: 768px) {
  .conversation-actions {
    opacity: 1;
  }
}
</style>
