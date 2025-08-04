<template>
  <div class="conversation-list">
    <!-- 折叠时不显示空状态 -->
    <div 
      v-if="!isCollapsed && conversations.length === 0" 
      class="empty-state"
    >
      <div class="empty-icon">💬</div>
      <p>还没有对话记录</p>
      <p class="empty-subtitle">开始新对话与法律助手交流吧</p>
    </div>
    
    <div v-else class="conversation-items">
      <ConversationItem
        v-for="conversation in conversations"
        :key="conversation.id"
        :conversation="conversation"
        :is-active="conversation.id === activeConversationId"
        @click.native="$emit('select-conversation', conversation.id)"
        @delete="$emit('delete-conversation', conversation.id)"
      />
    </div>
  </div>
</template>

<script>
import ConversationItem from './ConversationItem.vue'

export default {
  name: 'ConversationList',
  components: {
    ConversationItem
  },
  props: {
    conversations: {
      type: Array,
      default: () => []
    },
    activeConversationId: {
      type: String,
      default: ''
    },
    isCollapsed: {
      type: Boolean,
      default: false
    }
  },
  emits: ['select-conversation', 'delete-conversation']
}
</script>

<style scoped>
.conversation-list {
  height: 100%;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  text-align: center;
  color: var(--text-muted);
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.5;
}

.empty-subtitle {
  font-size: 12px;
  margin-top: 4px;
}

.conversation-items {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
</style>
