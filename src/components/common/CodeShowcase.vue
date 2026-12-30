<template>
  <div class="code-showcase-wrapper">
    <div class="code-header">
      <div class="code-title-group">
        <span class="code-dot red"></span>
        <span class="code-dot yellow"></span>
        <span class="code-dot green"></span>
        <span class="code-title">{{ title }}</span>
      </div>
      <div class="code-actions">
        <span class="code-lang-tag">{{ language }}</span>
        <button
          type="button"
          class="btn-copy-code"
          @click="copyCode"
          :class="{ copied: isCopied }"
          :aria-label="isCopied ? 'Code copied to clipboard' : 'Copy code to clipboard'"
          :title="isCopied ? 'Copied!' : 'Copy Code'"
        >
          <i :class="isCopied ? 'fas fa-check' : 'fas fa-copy'"></i>
          <span>{{ isCopied ? 'Copied!' : 'Copy' }}</span>
        </button>
      </div>
    </div>
    <div class="code-content-block">
      <pre><code>{{ codeText }}</code></pre>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CodeShowcase',
  props: {
    title: {
      type: String,
      default: 'Production Kafka Consumer'
    },
    language: {
      type: String,
      default: 'Java'
    },
    codeText: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      isCopied: false,
      timeoutId: null
    };
  },
  methods: {
    async copyCode() {
      try {
        await navigator.clipboard.writeText(this.codeText);
        this.isCopied = true;
        clearTimeout(this.timeoutId);
        this.timeoutId = setTimeout(() => {
          this.isCopied = false;
        }, 2200);
      } catch (err) {
        console.error('Failed to copy to clipboard:', err);
      }
    }
  },
  beforeUnmount() {
    clearTimeout(this.timeoutId);
  }
};
</script>

<style scoped lang="scss">
.code-showcase-wrapper {
  background: var(--bg-card);
  border: 1px solid var(--ring-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-xl);
  color-scheme: dark;
  margin: 2rem 0;
  text-align: left;
}

.code-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1.25rem;
  background: var(--bg-alt);
  border-bottom: 1px solid var(--ring-color);
  gap: 1rem;
}

.code-title-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;

  .code-dot {
    width: 11px;
    height: 11px;
    border-radius: 50%;

    &.red { background: var(--color-accent); }
    &.yellow { background: var(--color-accent); }
    &.green { background: var(--color-primary); }
  }

  .code-title {
    margin-left: 0.5rem;
    font-size: 0.85rem;
    font-family: var(--font-mono);
    color: var(--color-primary);
    font-weight: 500;
  }
}

.code-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;

  .code-lang-tag {
    font-size: 0.75rem;
    font-family: var(--font-mono);
    color: var(--color-primary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .btn-copy-code {
    background: var(--color-primary-light);
    border: 1px solid var(--color-primary-light);
    color: var(--color-primary);
    padding: 0.35rem 0.75rem;
    font-size: 0.8rem;
    border-radius: var(--radius-sm);
    font-family: var(--font-sans);

    &:hover {
      background: var(--color-primary-light);
      color: var(--color-accent);
      transform: none;
    }

    &.copied {
      background: var(--color-primary-light);
      border-color: var(--color-primary);
      color: var(--color-primary);
    }
  }
}

.code-content-block {
  padding: 1.25rem 1.5rem;
  overflow-x: auto;

  pre {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 0.875rem;
    line-height: 1.6;
    color: var(--color-primary);
  }

  code {
    font-family: inherit;
  }
}
</style>
