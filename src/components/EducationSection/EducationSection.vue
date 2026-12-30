<template>
  <section id="education" class="section-wrapper education-section">
    <div class="section-header">
      <span class="section-tag">Academic Background</span>
      <h2>Education & Foundations</h2>
      <p class="section-desc">
        Formal background in Information Technology and foundational computing sciences.
      </p>
    </div>

    <div class="education-grid">
      <div
        v-for="(school, index) in educations"
        :key="index"
        class="education-card"
      >
        <div class="edu-icon-bubble">
          <i class="fas fa-graduation-cap"></i>
        </div>

        <div class="edu-details">
          <div class="edu-top">
            <span class="edu-duration"><i class="far fa-calendar-alt"></i> {{ school.duration }}</span>
            <span class="edu-location"><i class="fas fa-map-marker-alt"></i> {{ school.location }}</span>
          </div>

          <h3 class="edu-degree">{{ school.degree }} - {{ school.field }}</h3>
          <h4 class="edu-school">{{ school.school }}</h4>
          <p v-if="school.details" class="edu-description">{{ school.details }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script src="./EducationSection.js"></script>
<style src="./EducationSection.scss" lang="scss"></style>