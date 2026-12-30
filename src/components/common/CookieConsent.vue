<template>
  <Transition name="banner-slide">
    <div v-if="isVisible" class="cookie-banner" role="region" aria-label="Cookie consent banner">
      <div class="cookie-content">
        <div class="cookie-icon">
          <i class="fas fa-cookie-bite"></i>
        </div>
        <div class="cookie-text">
          <p>
            This site uses cookies and local storage for preferences and anonymous analytics.
          </p>
        </div>
      </div>
      <div class="cookie-actions">
        <button type="button" class="btn-decline" @click="setConsent('declined')">
          Decline
        </button>
        <button type="button" class="btn-accept" @click="setConsent('accepted')">
          Accept All
        </button>
      </div>
    </div>
  </Transition>
</template>

<script>
export default {
  name: 'CookieConsent',
  data() {
    return {
      isVisible: false
    };
  },
  methods: {
    checkConsent() {
      const consent = localStorage.getItem('cookie_consent');
      if (!consent) {
        // Small delay for non-jarring appearance
        setTimeout(() => {
          this.isVisible = true;
        }, 800);
      }
    },
    setConsent(status) {
      localStorage.setItem('cookie_consent', status);
      this.isVisible = false;
      this.$emit('consent-updated', status);
    }
  },
  mounted() {
    this.checkConsent();
  }
};
</script>

<style scoped lang="scss">
.cookie-banner {
  position: fixed;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 3rem);
  max-width: 760px;
  background: var(--bg-card);
  backdrop-filter: blur(16px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  padding: 0.8rem 1.15rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  z-index: 950;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: stretch;
    bottom: 0.5rem;
    width: calc(100% - 1rem);
    padding: 0.75rem;
    gap: 0.6rem;
  }
}

.cookie-content {
  display: flex;
  align-items: center;
  gap: 1rem;

  .cookie-icon {
    font-size: 1.5rem;
    color: var(--color-primary);
    flex-shrink: 0;
  }

  p {
    margin: 0;
    font-size: 0.875rem;
    color: var(--text-secondary);
    line-height: 1.45;
  }

  @media (max-width: 640px) {
    .cookie-icon { display: none; }
    p { font-size: 0.8rem; text-align: center; }
  }
}

.cookie-actions {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-shrink: 0;

  button {
    padding: 0.5rem 1.1rem;
    font-size: 0.85rem;
    border-radius: var(--radius-md);
  }

  .btn-decline {
    background: transparent;
    color: var(--text-secondary);
    border: 1px solid var(--border-subtle);

    &:hover {
      background: var(--bg-alt);
      color: var(--text-primary);
    }
  }

  .btn-accept {
    background: var(--color-primary);
    color: var(--text-inverse);

    &:hover {
      background: var(--color-primary-hover);
    }
  }

  @media (max-width: 640px) {
    justify-content: center;
  }
}

.banner-slide-enter-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.banner-slide-leave-active {
  transition: all 0.25s ease-in;
}

.banner-slide-enter-from,
.banner-slide-leave-to {
  transform: translate(-50%, 100%);
  opacity: 0;
}
</style>
