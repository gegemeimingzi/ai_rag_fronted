import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    isLoggedIn: false,
    userInfo: {
      id: null,
      name: '',
      email: '',
      avatarUrl: ''
      // 你可以根据需求添加更多字段
    },
    token: '' // 登录令牌（如 JWT）
  }),

  getters: {
    isAuthenticated(state) {
      return state.isLoggedIn && !!state.token
    }
  },

  actions: {
    login(userData, token) {
      this.userInfo = { ...userData }
      this.token = token
      this.isLoggedIn = true
    },

    logout() {
      this.userInfo = {
        id: null,
        name: '',
        email: '',
        avatarUrl: ''
      }
      this.token = ''
      this.isLoggedIn = false
    },

    updateUserInfo(newInfo) {
      this.userInfo = { ...this.userInfo, ...newInfo }
    }
  }
})
