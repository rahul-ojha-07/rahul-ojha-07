<template>
  <section id="articles" class="section-wrapper articles-section">
    <div class="section-header">
      <span class="section-tag">Technical Writings</span>
      <h2>Backend Engineering Articles</h2>
      <p class="section-desc">
        Notes on Kafka consumers, distributed scheduling and SQL query performance.
        <a v-if="mediumProfile" :href="formatLink(mediumProfile)" target="_blank" rel="noopener noreferrer">
          See my writing on Medium
        </a>
      </p>
    </div>

    <div class="articles-grid">
      <article
        v-for="article in articles"
        :key="article.id"
        class="article-card"
      >
        <div class="article-meta-header">
          <div class="article-tags">
            <span v-for="(tag, idx) in article.tags" :key="idx" class="tag-badge">
              {{ tag }}
            </span>
          </div>
          <span class="read-time"><i class="far fa-clock"></i> {{ article.readTime }}</span>
        </div>

        <h3 class="article-title">
          <a v-if="article.link && article.link !== mediumProfile" :href="formatLink(article.link)" target="_blank" rel="noopener noreferrer">
            {{ article.title }}
          </a>
          <template v-else>{{ article.title }}</template>
        </h3>

        <p class="article-summary">{{ article.summary }}</p>

        <div class="article-footer">
          <div class="timestamp-info">
            <time class="published-date" :datetime="article.publishedDate">
              <i class="far fa-calendar-alt"></i> {{ formatDate(article.publishedDate) }}
            </time>
            <time class="last-updated-badge" :datetime="article.lastUpdated">
              <i class="fas fa-history"></i> Last updated: {{ formatDate(article.lastUpdated) }}
            </time>
          </div>
          <a
            v-if="article.link && article.link !== mediumProfile"
            :href="formatLink(article.link)"
            target="_blank"
            rel="noopener noreferrer"
            class="read-link"
            :aria-label="`Read full article: ${article.title}`"
          >
            <span>Read Article</span>
            <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </article>
    </div>
  </section>
</template>

<script>
import { appendUtmParameters } from '@/utils/utmUtils';

export default {
  name: 'ArticlesSection',
  props: {
    mediumProfile: String,
    articles: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    formatLink(url) {
      return appendUtmParameters(url);
    },
    formatDate(dateStr) {
      if (!dateStr) return '';
      try {
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-US', {
          timeZone: 'Asia/Kolkata',
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        });
      } catch {
        return dateStr;
      }
    }
  }
};
</script>

<style scoped lang="scss">
.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
}

.article-card {
  background: var(--bg-card);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-md);
  transition: all var(--transition-normal);

  &:hover {
    transform: translateY(-5px);
    border-color: var(--color-primary);
    box-shadow: var(--shadow-glow), var(--shadow-xl);

    .read-link {
      color: var(--color-primary-hover);
      i {
        transform: translateX(4px);
      }
    }
  }
}

.article-meta-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 1.25rem;

  .read-time {
    font-size: 0.8rem;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    gap: 0.35rem;
    white-space: nowrap;
  }
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;

  .tag-badge {
    font-size: 0.75rem;
    font-weight: 600;
    padding: 0.2rem 0.6rem;
    border-radius: var(--radius-full);
    background: var(--bg-alt);
    color: var(--text-secondary);
    border: 1px solid var(--border-subtle);
  }
}

.article-title {
  font-size: 1.35rem;
  margin: 0 0 1rem;
  line-height: 1.4;

  a {
    color: var(--text-primary);
    text-decoration: none;
    transition: color var(--transition-fast);

    &:hover {
      color: var(--color-primary);
    }
  }
}

.article-summary {
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0 0 1.5rem;
  flex-grow: 1;
}

.article-footer {
  padding-top: 1.25rem;
  border-top: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.timestamp-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.775rem;

  .published-date {
    color: var(--text-muted);
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }

  .last-updated-badge {
    color: var(--color-primary);
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }
}

.read-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-primary);
  text-decoration: none;

  i {
    transition: transform var(--transition-fast);
  }
}
</style>
