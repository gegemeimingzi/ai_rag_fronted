<template>
  <div class="chat-interface">
    <!-- 顶部导航 -->
    <div class="chat-header">
      <button 
        class="btn-icon mobile-menu-btn"
        @click="$emit('toggle-sidebar')"
        aria-label="切换侧边栏"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 12h18M3 6h18M3 18h18"/>
        </svg>
      </button>
      <h1 class="chat-title">法律助手</h1>
      <div class="chat-actions">
        <img 
          class="user-avatar" 
          :src="userAvatar" 
          alt="用户头像" 
          title="用户头像" 
        />
      </div>
    </div>

    <!-- 聊天内容区 -->
    <div class="chat-content">
      <MessageList
        :messages="currentMessages"
        :quickQuestions="quickQuestions"
        :isLoading="isLoading"
        @send-quick-question="handleQuickQuestion"
      />

      <MessageInput 
        ref="messageInputRef"
        :is-loading="isLoading"
        @send-message="sendMessage"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import MessageList from './MessageList.vue'
import MessageInput from './MessageInput.vue'
import { useUserStore } from '../../stores/user.js'
import { useConversationStore } from '../../stores/chat.js'

const userStore = useUserStore()
const conversationStore = useConversationStore()

// ✅ 使用当前会话的 isLoading 状态，避免不同会话冲突
const isLoading = computed(() => conversationStore.currentConversation?.isLoading || false)

const messageInputRef = ref(null)

const userAvatar = computed(() => userStore.userInfo.avatar || 'https://i.pravatar.cc/40')

// 当前激活会话消息列表
const currentMessages = computed(() => conversationStore.currentMessages)

// 快捷提问
const quickQuestions = ref([
  '合同纠纷如何处理？',
  '房屋买卖注意事项',
  '劳动争议解决方法',
  '知识产权保护',
  '交通事故赔偿标准'
])

// 发送消息，调用 Pinia 的方法
const sendMessage = async (content) => {
  if (!content || !content.trim()) return

  // 此处调用 Pinia 发送消息，Pinia内部会自动设置isLoading状态
  await conversationStore.sendMessage(content.trim())

  // 发送完成后清空输入框
  if (messageInputRef.value) {
    messageInputRef.value.setMessageContent('')
  }
}

// 快捷提问事件处理，填充输入框
const handleQuickQuestion = (question) => {
  if (messageInputRef.value) {
    messageInputRef.value.setMessageContent(question)
  }
}

// 监听当前会话切换，自动清空输入框
watch(() => conversationStore.currentConversationId, () => {
  if (messageInputRef.value) {
    messageInputRef.value.setMessageContent('')
  }
})

// 对外暴露重置方法
const reset = () => {
  if (messageInputRef.value) {
    messageInputRef.value.setMessageContent('')
  }
}

defineExpose({ reset })
</script>

<style scoped>
.chat-interface {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--chat-bg);
}

.chat-header {
  display: flex;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid var(--border-color);
  background-color: var(--bg-color);
  gap: 12px;
  flex-shrink: 0;
}

.mobile-menu-btn {
  display: none;
}

.chat-title {
  flex: 1;
  font-size: 18px;
  font-weight: 600;
  color: var(--text-color);
  margin: 0;
}

.chat-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  cursor: pointer;
  object-fit: cover;
  border: 1px solid var(--border-color);
}

.chat-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 0 24px 24px;
}
</style>
