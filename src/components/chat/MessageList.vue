<template>
  <div class="chat-messages" ref="messagesContainer">
    <div v-if="messages.length === 0" class="welcome-message">
      <div class="welcome-icon">⚖️</div>
      <h2>欢迎使用法律助手</h2>
      <p>我是您的专业法律顾问，可以帮您解答各种法律问题</p>
      
      <div class="quick-questions">
        <button
          v-for="question in quickQuestions"
          :key="question"
          class="quick-question-btn"
          @click="$emit('send-quick-question', question)"
        >
          {{ question }}
        </button>
      </div>
    </div>
    <div v-else>
      <MessageItem
        v-for="msg in messages"
        :key="msg.id"
        :message="msg"
      />
      <!-- 删除引用内容区域，交由 MessageItem 处理 -->

      <!-- 加载动画 -->
      <div v-if="isLoading" class="message loading-msg assistant-msg">
        <div class="thinking-text">助手正在思考...</div>
        <div class="loading-dots">
          <span></span><span></span><span></span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import MessageItem from './MessageItem.vue'

const props = defineProps({
  messages: {
    type: Array,
    required: true
  },
  quickQuestions: {
    type: Array,
    default: () => []
  },
  isLoading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['send-quick-question'])

const messagesContainer = ref(null)

const scrollToBottom = () => {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

watch(() => props.messages, () => {
  nextTick(() => {
    scrollToBottom()
  })
}, { deep: true })

watch(() => props.isLoading, () => {
  nextTick(() => {
    scrollToBottom()
  })
})
</script>

<style scoped>
.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.welcome-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
  padding: 40px 20px;
}

.welcome-icon {
  font-size: 64px;
  margin-bottom: 24px;
}

.welcome-message h2 {
  font-size: 24px;
  color: var(--text-color);
  margin-bottom: 12px;
}

.welcome-message p {
  color: var(--text-muted);
  font-size: 16px;
  margin-bottom: 32px;
  line-height: 1.5;
}

.quick-questions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  max-width: 500px;
}

.quick-question-btn {
  padding: 8px 16px;
  border: 1px solid var(--border-color);
  border-radius: 20px;
  background-color: var(--bg-color);
  color: var(--text-color);
  cursor: pointer;
  transition: all var(--transition-fast);
  font-size: 14px;
}

.quick-question-btn:hover {
  background-color: var(--hover-color);
  border-color: var(--primary-color);
}

.message.loading-msg {
  align-self: flex-start;
  background-color: var(--assistant-bg, #f1f0f0);
  color: transparent;
  cursor: default;
  padding: 10px 16px;
  border-radius: 16px 16px 16px 0;
  max-width: 70%;
  position: relative;
  user-select: none;
}

.thinking-text {
  font-size: 14px;
  color: var(--primary-color);
  margin-bottom: 6px;
  user-select: none;
}

.loading-dots {
  display: flex;
  gap: 6px;
  justify-content: flex-start;
  align-items: center;
  height: 14px;
}

.loading-dots span {
  width: 6px;
  height: 6px;
  background-color: var(--primary-color);
  border-radius: 50%;
  animation: blink 1.4s infinite both;
}

.loading-dots span:nth-child(1) {
  animation-delay: 0s;
}
.loading-dots span:nth-child(2) {
  animation-delay: 0.2s;
}
.loading-dots span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes blink {
  0%, 80%, 100% {
    opacity: 0.3;
  }
  40% {
    opacity: 1;
  }
}
</style>
