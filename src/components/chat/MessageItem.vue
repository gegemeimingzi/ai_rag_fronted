<template>
  <div class="message-item" :class="message.role">
    <div v-if="message.role === 'assistant'" class="message-avatar">
      <div class="avatar-assistant">⚖️</div>
    </div>
    <div v-else-if="message.role === 'user'" class="message-avatar">
      <img class="avatar-user" :src="userAvatar" alt="用户头像" />
    </div>

    <div class="message-content">
      <div class="message-bubble">
        <div v-html="renderedContent" class="markdown-content" />
      </div>

      <!-- 引用内容（仅 assistant + used_knowledge 为 true 时显示） -->
      <details
        v-if="message.role === 'assistant' && message.used_knowledge && message.source_documents?.length"
        class="ref-wrapper"
      >
        <summary class="ref-title">📚 引用内容（点击展开/收起）</summary>
        <div
          v-for="(doc, index) in message.source_documents"
          :key="index"
          class="ref-card"
        >
          <div class="ref-content">{{ doc.content }}</div>
          <div class="ref-meta">
            <span class="source-name">{{ doc.source_name }} {{ doc.source_text }}</span>
            <span class="score">匹配度: {{ Math.round(doc.score) }}%</span>
          </div>
        </div>
      </details>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import MarkdownIt from 'markdown-it'
import { useUserStore } from '../../stores/user.js'

const props = defineProps({
  message: {
    type: Object,
    required: true
  }
})

const userStore = useUserStore()
const userAvatar = computed(() => userStore.userInfo.avatar || 'https://i.pravatar.cc/40')

// markdown-it 实例
const md = new MarkdownIt({
  breaks: true,
  html: false,
  linkify: true
})

const renderedContent = computed(() => {
  return md.render(props.message.content || '')
})
</script>

<style scoped>
.message-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  max-width: 90%;
  margin-bottom: 18px;
}

.message-item.assistant {
  flex-direction: row;
  align-self: flex-start;
  margin-left: 8px;
}

.message-item.user {
  flex-direction: row-reverse;
  align-self: flex-end;
  margin-right: 4px;
}

.message-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.avatar-assistant {
  background-color: var(--message-bg-assistant);
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-color);
  user-select: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
}

.avatar-user {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid var(--border-color);
}

.message-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.message-bubble {
  padding: 14px 20px;
  border-radius: 18px;
  font-size: 16px;
  line-height: 1.5;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  word-break: break-word;
}

.message-item.assistant .message-bubble {
  background-color: var(--message-bg-assistant);
  color: var(--text-color);
  border-bottom-left-radius: 4px;
}

.message-item.user .message-bubble {
  background-color: var(--primary-color);
  color: white;
  border-bottom-right-radius: 4px;
}

/* markdown 样式 */
.markdown-content :deep(p) {
  margin: 0.5em 0;
}
.markdown-content :deep(code) {
  background: #f5f5f5;
  padding: 2px 4px;
  border-radius: 4px;
  font-family: monospace;
}
.markdown-content :deep(pre) {
  background: #f5f5f5;
  padding: 12px;
  border-radius: 6px;
  overflow-x: auto;
}

/* 引用内容样式 */
.ref-wrapper {
  margin-top: 10px;
  padding: 12px 16px;
  background-color: #f8fafc;
  border-radius: 8px;
  width: 100%; /* 与气泡等宽 */
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  border: 1px solid #dbeafe;
  font-size: 14px;
}

.ref-title {
  font-weight: 600;
  color: #1e40af;
  cursor: pointer;
  user-select: none;
}

.ref-wrapper summary {
  outline: none;
  list-style: none;
}

.ref-wrapper summary::-webkit-details-marker {
  display: none;
}

.ref-wrapper[open] summary::before {
  content: "▼ ";
}

.ref-wrapper:not([open]) summary::before {
  content: "▶ ";
}

.ref-card {
  padding: 10px 12px;
  background-color: #fff;
  border-radius: 6px;
  margin-top: 10px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
  line-height: 1.5;
}

.ref-meta {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  margin-top: 6px;
  color: #64748b;
}

.source-name {
  font-style: italic;
}

.score {
  font-weight: bold;
}
</style>
