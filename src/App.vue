<script setup>
import { ref } from 'vue'
import Sidebar from './components/sidebar/Sidebar.vue'
import ChatInterface from './components/chat/ChatInterface.vue'
import { useConversationStore } from './stores/chat.js'

const sidebarCollapsed = ref(false)
const chatRef = ref(null)

const conversationStore = useConversationStore()

function toggleSidebar() {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

function handleNewConversation() {
  conversationStore.createNewConversation()  // 新建并激活新会话
  chatRef.value?.reset?.()                   // 清空输入框
}
</script>

<template>
  <div class="app-container">
    <Sidebar 
      :is-collapsed="sidebarCollapsed" 
      @toggle-sidebar="toggleSidebar" 
      @new-conversation="handleNewConversation" 
    />
    <main class="main-content">
      <ChatInterface 
        ref="chatRef"
        :is-sidebar-collapsed="sidebarCollapsed" 
        @toggle-sidebar="toggleSidebar" 
      />
    </main>
  </div>
</template>

<style scoped>
.app-container {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  position: relative;
  background-color: var(--chat-bg);
}
</style>
