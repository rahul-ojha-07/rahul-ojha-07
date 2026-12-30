<template>
  <Transition name="slide-fade">
    <button
      v-if="isVisible"
      type="button"
      class="scroll-top-btn"
      @click="scrollToTop"
      aria-label="Scroll back to top"
      title="Scroll back to top"
    >
      <i class="fas fa-arrow-up"></i>
    </button>
  </Transition>
</template>

<script>
export default {
  name: 'ScrollTopButton',
  data() {
    return {
      isVisible: false
    };
  },
  methods: {
    handleScroll() {
      this.isVisible = window.scrollY > 320;
    },
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll, { passive: true });
    this.handleScroll();
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
  }
};
</script>

<style scoped lang="scss">
.scroll-top-btn {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  color: var(--text-inverse);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--border-subtle);
  z-index: 900;
  cursor: pointer;
  transition: all var(--transition-normal);

  &:hover {
    background: var(--color-primary-hover);
    transform: translateY(-4px) scale(1.05);
    box-shadow: var(--shadow-glow), var(--shadow-xl);
  }

  i {
    font-size: 1.1rem;
  }

  @media (max-width: 768px) {
    bottom: 1.5rem;
    right: 1.5rem;
    width: 44px;
    height: 44px;
  }
}

.slide-fade-enter-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.slide-fade-leave-active {
  transition: all 0.2s ease-in;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(16px) scale(0.9);
  opacity: 0;
}
</style>
