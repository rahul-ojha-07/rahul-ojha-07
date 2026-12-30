<template>
  <section id="faq" class="section-wrapper faq-section">
    <div class="section-header">
      <span class="section-tag">Frequently Asked Questions</span>
      <h2>Common Inquiries</h2>
      <p class="section-desc">
        Quick answers regarding technical capabilities, engineering philosophy, and collaboration opportunities.
      </p>
    </div>

    <div class="faq-container">
      <div
        v-for="(faq, index) in faqs"
        :key="index"
        class="faq-item"
        :class="{ active: openIndex === index }"
      >
        <button
          type="button"
          class="faq-question-btn"
          :aria-expanded="openIndex === index ? 'true' : 'false'"
          :aria-controls="`faq-answer-${index}`"
          @click="toggleFaq(index)"
        >
          <span class="question-text">{{ faq.question }}</span>
          <span class="faq-toggle-icon">
            <i class="fas fa-chevron-down"></i>
          </span>
        </button>

        <div
          :id="`faq-answer-${index}`"
          class="faq-answer-wrapper"
          :style="{ maxHeight: openIndex === index ? '300px' : '0' }"
          role="region"
        >
          <div class="faq-answer-content">
            <p>{{ faq.answer }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'FaqSection',
  props: {
    faqs: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      openIndex: 0 // First item open by default for immediate context
    };
  },
  methods: {
    toggleFaq(index) {
      this.openIndex = this.openIndex === index ? null : index;
    }
  }
};
</script>

<style scoped lang="scss">
.faq-section {
  max-width: 900px;
}

.faq-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.faq-item {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all var(--transition-normal);

  &:hover {
    border-color: var(--border-hover);
    box-shadow: var(--shadow-sm);
  }

  &.active {
    border-color: var(--color-primary-light);
    box-shadow: var(--shadow-md);

    .faq-toggle-icon {
      transform: rotate(180deg);
      color: var(--color-primary);
    }

    .question-text {
      color: var(--color-primary);
    }
  }
}

.faq-question-btn {
  width: 100%;
  padding: 1.25rem 1.5rem;
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  text-align: left;
  cursor: pointer;

  &:hover {
    transform: none;
    box-shadow: none;
  }
}

.question-text {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--text-primary);
  transition: color var(--transition-fast);
}

.faq-toggle-icon {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
  background: var(--bg-alt);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  color: var(--text-muted);
  transition: transform var(--transition-normal), color var(--transition-normal);
  flex-shrink: 0;
}

.faq-answer-wrapper {
  overflow: hidden;
  transition: max-height 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.faq-answer-content {
  padding: 0 1.5rem 1.5rem;

  p {
    margin: 0;
    font-size: 0.95rem;
    color: var(--text-secondary);
    line-height: 1.65;
  }
}
</style>
