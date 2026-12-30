<template>
  <Teleport to="#modals">
    <Transition name="search-fade">
      <div
        v-if="isOpen"
        class="search-modal-backdrop"
        @click.self="closeModal"
        role="dialog"
        aria-modal="true"
        aria-label="Full-site search"
      >
        <div class="search-modal-dialog">
          <!-- Search Input Bar -->
          <div class="search-input-wrapper">
            <i class="fas fa-search search-icon"></i>
            <input
              ref="searchInput"
              v-model="query"
              type="search"
              class="search-input"
              placeholder="Search the portfolio..."
              aria-label="Search"
              @keydown.esc="closeModal"
            />
            <button
              v-if="query"
              type="button"
              class="btn-clear-search"
              @click="handleClearSearch"
              title="Clear search"
              aria-label="Clear search"
            >
              <i class="fas fa-times"></i>
            </button>
            <kbd class="search-kbd">ESC</kbd>
          </div>

          <!-- Search Results Area -->
          <div class="search-results-area">
            <div v-if="!query.trim()" class="search-empty-hint">
              <p><i class="fas fa-lightbulb"></i> Pro tip: search for keywords like <strong>"Spring Boot"</strong>, <strong>"Kafka"</strong>, <strong>"OpenAI"</strong>, <strong>"Rakuten"</strong>, or <strong>"Microservices"</strong>.</p>
            </div>

            <div v-else-if="filteredResults.length === 0" class="search-no-results">
              <i class="fas fa-search-minus"></i>
              <h4>No matches found</h4>
              <p>Try searching with another keyword or technology.</p>
            </div>

            <div v-else class="search-results-list">
              <div
                v-for="(result, index) in filteredResults"
                :key="index"
                class="search-result-item"
                @click="navigateTo(result.targetId)"
              >
                <div class="result-badge" :class="result.categoryClass">
                  <i :class="result.icon"></i>
                  <span>{{ result.category }}</span>
                </div>
                <div class="result-content">
                  <h4 class="result-title">{{ result.title }}</h4>
                  <p class="result-snippet">{{ result.snippet }}</p>
                </div>
                <i class="fas fa-chevron-right result-arrow"></i>
              </div>
            </div>
          </div>

          <!-- Search Footer -->
          <div class="search-modal-footer">
            <div class="footer-shortcuts">
              <span><kbd>ESC</kbd> to close</span>
              <span><kbd>/</kbd> to search anywhere</span>
            </div>
            <span v-if="filteredResults.length > 0" class="results-count">
              {{ filteredResults.length }} {{ filteredResults.length === 1 ? 'match' : 'matches' }}
            </span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script>
export default {
  name: 'SearchModal',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    },
    portfolioData: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ['close', 'confirm-clear'],
  data() {
    return {
      query: ''
    };
  },
  watch: {
    isOpen(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          if (this.$refs.searchInput) {
            this.$refs.searchInput.focus();
          }
        });
      }
    }
  },
  computed: {
    filteredResults() {
      const q = this.query.trim().toLowerCase();
      if (!q || !this.portfolioData) return [];

      const results = [];

      // 1. Search Projects
      if (this.portfolioData.projects) {
        this.portfolioData.projects.forEach((proj) => {
          const inTitle = proj.title && proj.title.toLowerCase().includes(q);
          const inDesc = proj.description && proj.description.toLowerCase().includes(q);
          const inSkills = proj.skills && proj.skills.some((s) => s.toLowerCase().includes(q));

          if (inTitle || inDesc || inSkills) {
            results.push({
              category: 'Project',
              categoryClass: 'cat-project',
              icon: 'fas fa-laptop-code',
              title: proj.title,
              snippet: proj.description,
              targetId: '#projects'
            });
          }
        });
      }

      // 2. Search Experience
      if (this.portfolioData.experiences) {
        this.portfolioData.experiences.forEach((exp) => {
          const inCompany = exp.company && exp.company.toLowerCase().includes(q);
          const inRole = exp.role && exp.role.toLowerCase().includes(q);
          const inDesc = exp.description && exp.description.toLowerCase().includes(q);
          const inAchieve = exp.achievements && exp.achievements.some((a) => a.toLowerCase().includes(q));
          const inSkills = exp.skills && exp.skills.some((s) => s.toLowerCase().includes(q));

          if (inCompany || inRole || inDesc || inAchieve || inSkills) {
            results.push({
              category: 'Experience',
              categoryClass: 'cat-experience',
              icon: 'fas fa-briefcase',
              title: `${exp.role} @ ${exp.company}`,
              snippet: exp.description || (exp.achievements && exp.achievements[0]),
              targetId: '#experience'
            });
          }
        });
      }

      // 3. Search Skills
      if (this.portfolioData.skills && this.portfolioData.skills.categories) {
        this.portfolioData.skills.categories.forEach((cat) => {
          const matchedSkills = cat.items.filter((item) => item.toLowerCase().includes(q));
          if (matchedSkills.length > 0 || cat.name.toLowerCase().includes(q)) {
            results.push({
              category: 'Skill',
              categoryClass: 'cat-skill',
              icon: 'fas fa-check-circle',
              title: `${cat.name}: ${matchedSkills.join(', ')}`,
              snippet: `Category: ${cat.name} (${cat.items.length} technologies)`,
              targetId: '#about'
            });
          }
        });
      }

      // 4. Search Articles
      if (this.portfolioData.articles) {
        this.portfolioData.articles.forEach((art) => {
          const inTitle = art.title && art.title.toLowerCase().includes(q);
          const inSummary = art.summary && art.summary.toLowerCase().includes(q);
          const inTags = art.tags && art.tags.some((t) => t.toLowerCase().includes(q));

          if (inTitle || inSummary || inTags) {
            results.push({
              category: 'Article',
              categoryClass: 'cat-article',
              icon: 'fas fa-newspaper',
              title: art.title,
              snippet: art.summary,
              targetId: '#articles'
            });
          }
        });
      }

      // 5. Search FAQs
      if (this.portfolioData.faqs) {
        this.portfolioData.faqs.forEach((faq) => {
          const inQ = faq.question && faq.question.toLowerCase().includes(q);
          const inA = faq.answer && faq.answer.toLowerCase().includes(q);

          if (inQ || inA) {
            results.push({
              category: 'FAQ',
              categoryClass: 'cat-faq',
              icon: 'fas fa-question-circle',
              title: faq.question,
              snippet: faq.answer,
              targetId: '#faq'
            });
          }
        });
      }

      return results;
    }
  },
  methods: {
    closeModal() {
      this.$emit('close');
    },
    handleClearSearch() {
      if (this.query.length > 5) {
        // Request confirmation if a substantial query was entered
        this.$emit('confirm-clear', () => {
          this.query = '';
        });
      } else {
        this.query = '';
      }
    },
    navigateTo(targetId) {
      this.closeModal();
      this.$nextTick(() => {
        const el = document.querySelector(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }
};
</script>

<style scoped lang="scss">
.search-modal-backdrop {
  position: fixed;
  inset: 0;
  background: var(--bg-overlay);
  backdrop-filter: blur(8px);
  z-index: 10000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 4rem 1rem 2rem;

  @media (max-width: 640px) {
    padding: 1.5rem 0.75rem;
  }
}

.search-modal-dialog {
  background: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  width: 100%;
  max-width: 680px;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: slideDown 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--border-subtle);
  gap: 0.75rem;
  background: var(--bg-card);

  .search-icon {
    font-size: 1.1rem;
    color: var(--color-primary);
  }

  .search-input {
    flex: 1;
    background: transparent;
    border: none;
    color: var(--text-primary);
    font-size: 1.05rem;
    font-family: var(--font-sans);
    outline: none;

    &::placeholder {
      color: var(--text-muted);
    }
  }

  .btn-clear-search {
    background: transparent;
    border: none;
    color: var(--text-muted);
    padding: 0.35rem;
    cursor: pointer;
    font-size: 0.9rem;

    &:hover {
      color: var(--color-error);
    }
  }

  .search-kbd {
    padding: 0.2rem 0.5rem;
    font-size: 0.75rem;
    font-family: var(--font-mono);
    color: var(--text-muted);
    background: var(--bg-alt);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
  }
}

.search-results-area {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  min-height: 220px;
  max-height: 50vh;
}

.search-empty-hint {
  padding: 2rem 1rem;
  text-align: center;
  color: var(--text-muted);
  font-size: 0.95rem;

  i {
    color: var(--color-warning);
    margin-right: 0.5rem;
  }
}

.search-no-results {
  text-align: center;
  padding: 3rem 1rem;
  color: var(--text-muted);

  i {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    opacity: 0.6;
  }

  h4 {
    margin: 0 0 0.5rem;
    color: var(--text-primary);
  }

  p {
    margin: 0;
    font-size: 0.9rem;
  }
}

.search-results-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.search-result-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.85rem 1rem;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  cursor: pointer;
  transition: all var(--transition-fast);

  &:hover {
    background: var(--bg-alt);
    border-color: var(--border-subtle);
    transform: translateX(3px);

    .result-arrow {
      color: var(--color-primary);
      transform: translateX(2px);
    }
  }
}

.result-badge {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.65rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  flex-shrink: 0;

  &.cat-project {
    background: var(--color-primary-light);
    color: var(--color-primary);
  }
  &.cat-experience {
    background: var(--color-primary-light);
    color: var(--color-secondary);
  }
  &.cat-skill {
    background: var(--color-success-bg);
    color: var(--color-success);
  }
  &.cat-article {
    background: var(--color-primary-light);
    color: var(--color-accent);
  }
  &.cat-faq {
    background: var(--color-primary-light);
    color: var(--color-warning);
  }
}

.result-content {
  flex: 1;
  min-width: 0;

  .result-title {
    margin: 0 0 0.25rem;
    font-size: 0.95rem;
    color: var(--text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .result-snippet {
    margin: 0;
    font-size: 0.825rem;
    color: var(--text-secondary);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    line-height: 1.4;
  }
}

.result-arrow {
  font-size: 0.85rem;
  color: var(--text-muted);
  transition: transform var(--transition-fast);
}

.search-modal-footer {
  padding: 0.75rem 1.25rem;
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-card);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  color: var(--text-muted);

  .footer-shortcuts {
    display: flex;
    gap: 1rem;

    kbd {
      padding: 0.15rem 0.35rem;
      background: var(--bg-alt);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-sm);
      font-family: var(--font-mono);
      font-size: 0.75rem;
    }
  }
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-16px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.search-fade-enter-active,
.search-fade-leave-active {
  transition: opacity 0.2s ease;
}

.search-fade-enter-from,
.search-fade-leave-to {
  opacity: 0;
}
</style>
