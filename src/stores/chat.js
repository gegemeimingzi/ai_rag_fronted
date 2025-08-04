import { defineStore } from 'pinia'
import axios from 'axios'

export const useConversationStore = defineStore('chat', {
  state: () => ({
    conversations: [],            // 会话列表 [{ id, title, messages: [], isLoading }]
    currentConversationId: null,  // 当前激活会话 ID
    isCreatingNewConversation: false, // 标记是否处于新建会话但未发送消息状态
  }),

  getters: {
    // 当前激活的会话对象
    currentConversation(state) {
      return state.conversations.find(c => c.id === state.currentConversationId) || null
    },

    // 当前会话的消息列表
    currentMessages(state) {
      const convo = state.conversations.find(c => c.id === state.currentConversationId)
      return convo ? convo.messages : []
    }
  },

  actions: {
    // 设置是否处于新建会话状态
    setCreatingNewConversation(flag) {
      this.isCreatingNewConversation = flag
      if (flag) {
        this.currentConversationId = null
      }
    },

    // 创建一个新会话
    createNewConversation() {
      const newConvo = {
        id: Date.now().toString(),
        title: '新会话',
        messages: [],
        isLoading: false
      }
      this.conversations.unshift(newConvo)
      this.currentConversationId = newConvo.id
      this.isCreatingNewConversation = false
    },

    // 设置当前激活会话
    setActiveConversation(id) {
      const found = this.conversations.find(c => c.id === id)
      if (found) {
        this.currentConversationId = id
        this.isCreatingNewConversation = false
      }
    },

    // 删除指定会话
    deleteConversation(id) {
      this.conversations = this.conversations.filter(c => c.id !== id)
      if (this.currentConversationId === id) {
        this.currentConversationId = this.conversations.length > 0 ? this.conversations[0].id : null
      }
      if (this.isCreatingNewConversation && this.currentConversationId === null) {
        this.isCreatingNewConversation = false
      }
    },

    // 清空所有会话
    clearConversations() {
      this.conversations = []
      this.currentConversationId = null
      this.isCreatingNewConversation = false
    },

    // 发送消息
    async sendMessage(content) {
      if (!content?.trim()) return

      // 创建新会话（如果当前为空或正在新建）
      if (this.isCreatingNewConversation || !this.currentConversationId) {
        this.createNewConversation()
      }

      const convo = this.conversations.find(c => c.id === this.currentConversationId)
      if (!convo) return

      // 设置该会话的局部 loading 状态
      convo.isLoading = true
      const timestamp = Date.now()

      // 添加用户消息
      const userMsg = {
        id: timestamp.toString(),
        role: 'user',
        content: content.trim(),
        timestamp
      }
      convo.messages.push(userMsg)

      try {
        const payload = {
          session_id: this.currentConversationId,
          messages: convo.messages.map(msg => ({
            role: msg.role,
            content: msg.content
          }))
        }

        const res = await axios.post('http://127.0.0.1:8000/chat', payload)
        const data = res.data

        // 添加助手回复
        const assistantMsg = {
          id: (timestamp + 1).toString(),
          role: 'assistant',
          content: data.answer || '（无回复）',
          timestamp: timestamp + 1,
          used_knowledge: data.used_knowledge || false,
          source_documents: data.source_documents || [],
          top_score: data.top_score,
          no_use_reason: data.no_use_reason || ''
        }

        convo.messages.push(assistantMsg)
      } catch (error) {
        console.error('发送消息失败:', error)
        convo.messages.push({
          id: (timestamp + 1).toString(),
          role: 'assistant',
          content: '❌ 网络错误，请稍后重试',
          timestamp: timestamp + 1
        })
      } finally {
        // 取消该会话的 loading 状态
        convo.isLoading = false
      }
    }
  }
})
