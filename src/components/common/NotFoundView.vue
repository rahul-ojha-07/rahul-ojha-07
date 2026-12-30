<template>
  <div class="not-found-container">
    <div class="not-found-card">
      <div class="code-badge">404 ERROR</div>
      <h1>Page Not Found</h1>
      <p class="desc">
        Looks like you've ventured into uncharted territory. The route or resource you are looking for does not exist or has been relocated.
      </p>

      <div class="actions-group">
        <a href="#home" class="btn-primary" @click="$emit('navigate', '#home')">
          <i class="fas fa-home"></i> Return Home
        </a>
        <button type="button" class="btn-secondary" @click="$emit('open-search')">
          <i class="fas fa-search"></i> Search Portfolio
        </button>
        <a href="#contact" class="btn-ghost" @click="$emit('navigate', '#contact')">
          <i class="fas fa-envelope"></i> Contact Rahul
        </a>
      </div>

      <div class="status-indicator">
        <span class="status-dot"></span> All backend microservices are currently operational (99.9% uptime).
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NotFoundView',
  emits: ['navigate', 'open-search']
};
</script>

<style scoped lang="scss">
.not-found-container {
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem 1.5rem;
}

.not-found-card {
  max-width: 580px;
  background: var(--bg-card);
  backdrop-filter: blur(16px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 3rem 2.5rem;
  text-align: center;
  box-shadow: var(--shadow-xl);

  @media (max-width: 640px) {
    padding: 2rem 1.5rem;
  }
}

.code-badge {
  display: inline-block;
  padding: 0.35rem 1rem;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 1px;
  color: var(--color-error);
  background: var(--color-error-bg);
  border-radius: var(--radius-full);
  margin-bottom: 1.5rem;
}

h1 {
  font-size: 2.5rem;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

.desc {
  font-size: 1.05rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 2rem;
}

.actions-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 2rem;

  a, button {
    padding: 0.75rem 1.25rem;
    font-size: 0.9rem;
    border-radius: var(--radius-md);
  }

  .btn-primary {
    background: var(--color-primary);
    color: var(--text-inverse);
    &:hover {
      background: var(--color-primary-hover);
    }
  }

  .btn-secondary {
    background: var(--bg-alt);
    color: var(--text-primary);
    border: 1px solid var(--border-subtle);
    &:hover {
      background: var(--border-subtle);
    }
  }

  .btn-ghost {
    background: transparent;
    color: var(--color-primary);
    border: 1px solid var(--color-primary-light);
    &:hover {
      background: var(--color-primary-light);
    }
  }
}

.status-indicator {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: var(--text-muted);

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--color-success);
  }
}
</style>
