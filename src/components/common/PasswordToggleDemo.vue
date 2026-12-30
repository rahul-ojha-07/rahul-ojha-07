<template>
  <div class="password-demo-card">
    <div class="card-header">
      <div class="icon-badge">
        <i class="fas fa-shield-alt"></i>
      </div>
      <div>
        <h4>Client Architecture Demo & Access Key</h4>
        <p>Example restricted sandbox access key with password visibility toggle</p>
      </div>
    </div>

    <div class="input-container">
      <div class="password-field-wrapper">
        <input
          :type="showPassword ? 'text' : 'password'"
          v-model="accessKey"
          class="password-input"
          placeholder="Enter or view sandbox access key"
          aria-label="Sandbox access key"
        />
        <button
          type="button"
          class="btn-toggle-visibility"
          @click="toggleVisibility"
          :aria-label="showPassword ? 'Hide password' : 'Show password'"
          :title="showPassword ? 'Hide password' : 'Show password'"
        >
          <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
        </button>
      </div>
      <button type="button" class="btn-verify" @click="handleVerify">
        {{ verified ? 'Verified' : 'Verify Key' }}
      </button>
    </div>

    <p v-if="feedbackMsg" :class="['feedback-msg', verified ? 'success' : 'info']">
      <i :class="verified ? 'fas fa-check-circle' : 'fas fa-info-circle'"></i>
      {{ feedbackMsg }}
    </p>
  </div>
</template>

<script>
export default {
  name: 'PasswordToggleDemo',
  data() {
    return {
      accessKey: 'rakuten-cloud-sandbox-demo-key-2026',
      showPassword: false,
      verified: false,
      feedbackMsg: ''
    };
  },
  methods: {
    toggleVisibility() {
      this.showPassword = !this.showPassword;
    },
    handleVerify() {
      if (!this.accessKey.trim()) {
        this.feedbackMsg = 'Please enter an access key.';
        this.verified = false;
        return;
      }
      this.verified = true;
      this.feedbackMsg = 'Access key authenticated! Secure architecture sandbox unlocked.';
      setTimeout(() => {
        this.feedbackMsg = '';
      }, 4000);
    }
  }
};
</script>

<style scoped lang="scss">
.password-demo-card {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  margin: 2.5rem 0 1rem;
  text-align: left;
  box-shadow: var(--shadow-sm);
  transition: border-color var(--transition-fast);

  &:hover {
    border-color: var(--border-hover);
  }
}

.card-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;

  .icon-badge {
    width: 42px;
    height: 42px;
    border-radius: var(--radius-md);
    background: var(--color-primary-light);
    color: var(--color-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    flex-shrink: 0;
  }

  h4 {
    margin: 0 0 0.25rem;
    font-size: 1.1rem;
    color: var(--text-primary);
  }

  p {
    margin: 0;
    font-size: 0.85rem;
    color: var(--text-secondary);
  }
}

.input-container {
  display: flex;
  gap: 0.75rem;

  @media (max-width: 640px) {
    flex-direction: column;
  }
}

.password-field-wrapper {
  position: relative;
  flex: 1;

  .password-input {
    width: 100%;
    padding: 0.75rem 2.75rem 0.75rem 1rem;
    background: var(--bg-secondary);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-md);
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 0.9rem;
    outline: none;
    transition: border-color var(--transition-fast), box-shadow var(--transition-fast);

    &:focus {
      border-color: var(--border-focus);
      box-shadow: 0 0 0 3px var(--color-primary-light);
    }
  }

  .btn-toggle-visibility {
    position: absolute;
    right: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    background: transparent;
    border: none;
    color: var(--text-muted);
    font-size: 1rem;
    padding: 0.25rem;
    cursor: pointer;

    &:hover {
      color: var(--color-primary);
      transform: translateY(-50%);
      box-shadow: none;
    }
  }
}

.btn-verify {
  padding: 0.75rem 1.5rem;
  background: var(--color-primary);
  color: var(--text-inverse);
  border-radius: var(--radius-md);
  font-size: 0.9rem;
  flex-shrink: 0;

  &:hover {
    background: var(--color-primary-hover);
  }
}

.feedback-msg {
  margin: 0.75rem 0 0;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &.success {
    color: var(--color-success);
  }

  &.info {
    color: var(--color-primary);
  }
}
</style>
