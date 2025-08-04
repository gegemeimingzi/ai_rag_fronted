<template>
  <div 
    class="avatar"
    :class="[`avatar-${size}`, { 'avatar-online': isOnline }]"
    :style="{ backgroundColor: backgroundColor }"
  >
    <img 
      v-if="src" 
      :src="src" 
      :alt="alt"
      class="avatar-image"
      @error="onImageError"
    />
    <div v-else class="avatar-text">
      {{ avatarText }}
    </div>
    <div v-if="showStatus" class="avatar-status" :class="statusClass"></div>
  </div>
</template>

<script>
export default {
  name: 'Avatar',
  props: {
    src: {
      type: String,
      default: ''
    },
    alt: {
      type: String,
      default: 'Avatar'
    },
    size: {
      type: String,
      default: 'medium',
      validator: value => ['small', 'medium', 'large'].includes(value)
    },
    name: {
      type: String,
      default: ''
    },
    isOnline: {
      type: Boolean,
      default: false
    },
    showStatus: {
      type: Boolean,
      default: false
    },
    backgroundColor: {
      type: String,
      default: '#2563eb'
    }
  },
  computed: {
    avatarText() {
      if (!this.name) return '用户'
      const words = this.name.split(' ')
      if (words.length === 1) {
        return words[0].charAt(0).toUpperCase()
      }
      return words.map(word => word.charAt(0).toUpperCase()).join('').slice(0, 2)
    },
    statusClass() {
      return this.isOnline ? 'status-online' : 'status-offline'
    }
  },
  methods: {
    onImageError() {
      this.$emit('error')
    }
  }
}
</script>

<style scoped>
.avatar {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  overflow: hidden;
  user-select: none;
  flex-shrink: 0;
}

.avatar-small {
  width: 32px;
  height: 32px;
  font-size: 12px;
}

.avatar-medium {
  width: 40px;
  height: 40px;
  font-size: 16px;
}

.avatar-large {
  width: 56px;
  height: 56px;
  font-size: 20px;
}

.avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-text {
  color: white;
  font-weight: 500;
  text-transform: uppercase;
}

.avatar-status {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid white;
}

.avatar-large .avatar-status {
  width: 16px;
  height: 16px;
  border-width: 3px;
}

.status-online {
  background-color: #10b981;
}

.status-offline {
  background-color: #6b7280;
}

.avatar-online {
  box-shadow: 0 0 0 2px #10b981;
}
</style>