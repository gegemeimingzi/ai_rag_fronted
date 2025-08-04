<template>
  <div class="message-input-container">
    <div class="input-wrapper">
      <textarea
        ref="textareaRef"
        v-model="message"
        class="message-input"
        placeholder="请输入您的法律问题..."
        @keydown="handleKeydown"
        @input="adjustHeight"
        rows="1"
        :disabled="isLoading"
      />
      <div class="input-actions">
        <button
          class="btn-icon attach-btn"
          title="附件"
          @click="handleAttach"
          :disabled="isLoading"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.49"/>
          </svg>
        </button>
        <button
          class="btn-icon send-btn"
          :class="{ 'can-send': canSend }"
          title="发送"
          @click="sendMessage"
          :disabled="!canSend || isLoading"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'

const props = defineProps({
  isLoading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['send-message'])

const message = ref('')
const textareaRef = ref(null)

const MAX_HEIGHT = 150

const canSend = computed(() => {
  return message.value.trim().length > 0 && !props.isLoading
})

const adjustHeight = () => {
  nextTick(() => {
    const el = textareaRef.value
    if (!el) return
    el.style.height = 'auto'
    const newHeight = Math.min(el.scrollHeight, MAX_HEIGHT)
    el.style.height = newHeight + 'px'
    el.style.overflowY = el.scrollHeight > MAX_HEIGHT ? 'auto' : 'hidden'
  })
}

const sendMessage = () => {
  if (!canSend.value) return
  emit('send-message', message.value.trim())
  message.value = ''
  adjustHeight()
}

const handleKeydown = (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    sendMessage()
  }
}

const handleAttach = () => {
  alert('附件功能尚未实现')
}

const setMessageContent = (content) => {
  message.value = content
  nextTick(() => {
    if(textareaRef.value) textareaRef.value.focus()
    adjustHeight()
  })
}

defineExpose({
  setMessageContent
})

nextTick(() => {
  adjustHeight()
})
</script>

<style scoped>
.message-input-container {
  border-top: 1px solid var(--border-color);
  padding: 12px 16px;
  background-color: var(--input-bg);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.message-input {
  flex: 1;
  resize: none;
  border: 1.5px solid var(--border-color);
  border-radius: 24px;
  padding: 12px 20px;
  font-size: 16px;
  line-height: 1.5;
  max-height: 150px;
  overflow-y: hidden;
  background-color: var(--input-bg);
  color: var(--text-color);
  outline: none;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
  box-shadow: inset 0 0 5px rgba(0,0,0,0.05);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.message-input::placeholder {
  color: var(--text-muted);
  opacity: 0.7;
}

.message-input:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 8px var(--primary-color);
}

.input-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

.btn-icon {
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px;
  color: var(--text-muted);
  border-radius: 50%;
  transition: color 0.25s ease, background-color 0.25s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-icon:hover:not(:disabled) {
  color: var(--primary-color);
  background-color: rgba(0, 123, 255, 0.1);
}

.btn-icon:disabled {
  cursor: not-allowed;
  opacity: 0.4;
}

.send-btn.can-send {
  color: var(--primary-color);
}
</style>
