<template>
  <section id="about" class="section-wrapper about-section" aria-label="About me">
    <div v-if="aboutData.metrics?.length" class="metrics-grid">
      <div v-for="metric in aboutData.metrics" :key="metric.label" class="metric-card">
        <div class="metric-value">{{ metric.value }}</div>
        <div class="metric-label">{{ metric.label }}</div>
        <div class="metric-desc">{{ metric.description }}</div>
      </div>
    </div>

    <div class="about-intro">
      <img src="@/assets/undraw/software-engineer.svg" alt="" loading="lazy" width="960" height="616" />
      <div class="section-header">
        <span class="section-tag">About Me</span>
        <h2>{{ aboutData.headline || 'About my work' }}</h2>
        <p v-for="(paragraph, index) in aboutData.paragraphs" :key="index">
          {{ paragraph }}
        </p>
      </div>
    </div>

    <!-- Skills Section with Category Filter -->
    <div class="skills-block">
      <div class="skills-header">
        <h3>Technical skills</h3>

        <!-- Category Filter Tabs -->
        <div class="category-tabs" role="tablist">
          <button
            type="button"
            class="tab-btn"
            :class="{ active: selectedCategory === 'all' }"
            @click="selectedCategory = 'all'"
            role="tab"
            :aria-selected="selectedCategory === 'all'"
          >
            <i class="fas fa-th-large"></i> All Skills
          </button>
          <button
            v-for="cat in skillsData.categories"
            :key="cat.id"
            type="button"
            class="tab-btn"
            :class="{ active: selectedCategory === cat.id }"
            @click="selectedCategory = cat.id"
            role="tab"
            :aria-selected="selectedCategory === cat.id"
          >
            <i :class="cat.icon"></i> {{ cat.name }}
          </button>
        </div>
      </div>

      <!-- Skills Badges Grid -->
      <div class="skills-badges-grid">
        <div
          v-for="(skill, idx) in displayedSkills"
          :key="idx"
          class="skill-chip"
        >
          <span class="chip-dot"></span>
          <span class="chip-name">{{ skill }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script src="./AboutSection.js"></script>
<style src="./AboutSection.scss" lang="scss"></style>