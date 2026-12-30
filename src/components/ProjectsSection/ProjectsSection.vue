<template>
  <section id="projects" class="section-wrapper projects-section">
    <div class="section-header">
      <span class="section-tag">Portfolio Work</span>
      <h2>Featured Engineering Projects</h2>
      <p class="section-desc">
        Explore my Java and Spring Boot projects, from a Telegram weather bot to Kafka microservices on Kubernetes.
      </p>

      <!-- Project Category Filters -->
      <div class="project-filter-tabs">
        <button
          type="button"
          class="filter-btn"
          :class="{ active: activeFilter === 'all' }"
          @click="activeFilter = 'all'"
        >
          All ({{ projects.length }})
        </button>
        <button
          type="button"
          class="filter-btn"
          :class="{ active: activeFilter === 'featured' }"
          @click="activeFilter = 'featured'"
        >
          <i class="fas fa-star"></i> Featured
        </button>
        <button
          v-for="cat in uniqueCategories"
          :key="cat"
          type="button"
          class="filter-btn"
          :class="{ active: activeFilter === cat }"
          @click="activeFilter = cat"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <!-- Projects Grid -->
    <div class="projects-grid">
      <article
        v-for="project in filteredProjects"
        :key="project.id || project.title"
        class="project-card"
      >
        <!-- Project Image Container -->
        <div class="project-image-wrapper">
          <img
            :src="project.image"
            :alt="`${project.title} Preview`"
            class="project-image"
            width="1200"
            height="600"
            loading="lazy"
          />
          <div v-if="project.featured" class="featured-badge">
            <i class="fas fa-star"></i> Featured
          </div>
          <div v-if="project.category" class="category-tag">
            {{ project.category }}
          </div>
        </div>

        <!-- Project Details -->
        <div class="project-details">
          <h3 class="project-title">{{ project.title }}</h3>
          <p class="project-desc">{{ project.description }}</p>

          <!-- Skills Badges -->
          <div class="project-skills">
            <span
              v-for="(skill, sIdx) in project.skills"
              :key="sIdx"
              class="skill-tag"
            >
              {{ skill }}
            </span>
          </div>

          <!-- Links -->
          <div class="project-links-row">
            <a
              :href="formatLink(project.github)"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-project-github"
              :aria-label="`View ${project.title} source code on GitHub`"
              :title="`View ${project.title} source code on GitHub`"
            >
              <i class="fab fa-github"></i>
              <span>View source on GitHub</span>
            </a>
            <a
              v-if="project.liveDemo"
              :href="formatLink(project.liveDemo)"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-project-demo"
              :aria-label="`Launch ${project.title} live demo`"
              :title="`Launch ${project.title} live demo`"
            >
              <i class="fas fa-external-link-alt"></i>
              <span>Live Demo</span>
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script src="./ProjectsSection.js"></script>
<style src="./ProjectsSection.scss" lang="scss"></style>
