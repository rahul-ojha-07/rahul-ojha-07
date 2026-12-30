<template>
  <Teleport to="#modals">
    <Transition name="fade">
      <div
        v-if="isOpen"
        class="confirm-modal-backdrop"
        @click.self="handleCancel"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="titleId"
      >
        <div class="confirm-modal-card">
          <div class="confirm-modal-header">
            <div class="confirm-modal-icon" :class="confirmType">
              <i v-if="confirmType === 'danger'" class="fas fa-exclamation-triangle"></i>
              <i v-else class="fas fa-info-circle"></i>
            </div>
            <h3 :id="titleId">{{ title }}</h3>
          </div>
          <div class="confirm-modal-body">
            <p>{{ message }}</p>
          </div>
          <div class="confirm-modal-actions">
            <button
              type="button"
              class="btn-cancel"
              @click="handleCancel"
            >
              {{ cancelText }}
            </button>
            <button
              type="button"
              :class="['btn-confirm', confirmType]"
              @click="handleConfirm"
            >
              {{ confirmText }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script>
export default {
  name: 'ConfirmModal',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: 'Are you sure?'
    },
    message: {
      type: String,
      default: 'This action cannot be undone.'
    },
    confirmText: {
      type: String,
      default: 'Confirm'
    },
    cancelText: {
      type: String,
      default: 'Cancel'
    },
    confirmType: {
      type: String,
      default: 'danger', // 'danger' | 'primary'
      validator: (val) => ['danger', 'primary'].includes(val)
    }
  },
  emits: ['confirm', 'cancel'],
  data() {
    return {
      titleId: `modal-title-${Math.random().toString(36).substr(2, 9)}`
    };
  },
  methods: {
    handleConfirm() {
      this.$emit('confirm');
    },
    handleCancel() {
      this.$emit('cancel');
    },
    handleKeydown(e) {
      if (this.isOpen && e.key === 'Escape') {
        this.handleCancel();
      }
    }
  },
  mounted() {
    window.addEventListener('keydown', this.handleKeydown);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.handleKeydown);
  }
};
</script>

<style scoped lang="scss">
.confirm-modal-backdrop {
  position: fixed;
  inset: 0;
  background: var(--bg-overlay);
  backdrop-filter: blur(8px);
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.confirm-modal-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  width: 100%;
  max-width: 440px;
  padding: 1.75rem;
  animation: popIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.confirm-modal-header {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1rem;

  h3 {
    margin: 0;
    font-size: 1.25rem;
    color: var(--text-primary);
  }
}

.confirm-modal-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;

  &.danger {
    background: var(--color-error-bg);
    color: var(--color-error);
  }

  &.primary {
    background: var(--color-primary-light);
    color: var(--color-primary);
  }
}

.confirm-modal-body {
  p {
    margin: 0 0 1.5rem;
    color: var(--text-secondary);
    font-size: 0.95rem;
    line-height: 1.5;
  }
}

.confirm-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;

  button {
    padding: 0.6rem 1.25rem;
    font-size: 0.9rem;
    border-radius: var(--radius-md);
  }

  .btn-cancel {
    background: var(--bg-alt);
    color: var(--text-secondary);
    border: 1px solid var(--border-subtle);

    &:hover {
      background: var(--border-subtle);
      color: var(--text-primary);
    }
  }

  .btn-confirm {
    color: var(--text-inverse);

    &.danger {
      background: var(--color-error);
      &:hover {
        background: var(--color-primary);
      }
    }

    &.primary {
      background: var(--color-primary);
      &:hover {
        background: var(--color-primary-hover);
      }
    }
  }
}

@keyframes popIn {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
