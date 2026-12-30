<template>
  <section id="experience" class="section-wrapper experience-section">
    <div class="section-header">
      <span class="section-tag">Career Journey</span>
      <h2>Professional Experience</h2>
      <p class="section-desc">
        Production track record designing and maintaining enterprise backends, distributed data pipelines, and cloud microservices.
      </p>
    </div>

    <div class="experience-timeline">
      <div
        v-for="(job, index) in experiences"
        :key="index"
        class="timeline-item"
        :class="[
          index % 2 === 0 ? 'timeline-item-left' : 'timeline-item-right',
          { 'is-expanded': isExpanded(index) }
        ]"
      >
        <!-- Milestone Marker on the vertical timeline spine -->
        <div class="timeline-marker" :class="{ 'is-current': isCurrentJob(job) }">
          <div class="marker-dot">
            <i class="fas fa-briefcase"></i>
          </div>
          <span v-if="isCurrentJob(job)" class="marker-pulse-ring"></span>
        </div>

        <!-- Experience Card with Left-Logo / Right-Content and Smooth FLIP Animation -->
        <div
          :id="`experience-card-${index}`"
          class="experience-card"
          :class="{ 'is-expanded': isExpanded(index) }"
        >
        <div class="card-inner-layout">
          <!-- Logo Section (Left when collapsed, Top & Prominent when expanded) -->
          <div class="logo-column">
            <div class="logo-box">
              <img
                v-if="job.logo && !logoErrors[index]"
                :src="job.logo"
                :alt="`${job.company} logo`"
                class="company-logo-img"
                loading="lazy"
                @error="onLogoError(index)"
              />
              <div v-else class="company-logo-fallback">
                <i class="fas fa-building"></i>
                <span>{{ job.company }}</span>
              </div>
            </div>
          </div>

          <!-- Content Section (Right when collapsed, Underneath when expanded) -->
          <div class="content-column">
            <!-- Header: Role, Company, Location, Dates -->
            <div class="role-header">
              <div class="title-row">
                <h3 class="role-title">{{ job.role }}</h3>
                <span v-if="job.badge" class="role-badge">
                  {{ job.badge }}
                </span>
              </div>

              <div class="meta-row">
                <span class="meta-item company-name">
                  <i class="fas fa-building meta-icon"></i>
                  <strong>{{ job.company }}</strong>
                </span>
                <span class="meta-bullet">&bull;</span>
                <span class="meta-item location">
                  <i class="fas fa-map-marker-alt meta-icon"></i>
                  {{ job.location }}
                </span>
                <span class="meta-bullet">&bull;</span>
                <span class="meta-item dates">
                  <i class="far fa-calendar-alt meta-icon"></i>
                  {{ formatDuration(job) }}
                </span>
              </div>
            </div>

            <!-- Short Description (Always visible) -->
            <p class="short-desc">
              {{ job.shortDescription || job.description }}
            </p>

            <!-- Toggle Arrow Button -->
            <div class="toggle-action-bar">
              <button
                type="button"
                class="btn-toggle-expand"
                @click="toggleDetails(index)"
                :aria-expanded="isExpanded(index) ? 'true' : 'false'"
                :aria-controls="`exp-details-${index}`"
              >
                <span class="btn-text">
                  {{ isExpanded(index) ? 'Show Less' : 'View Full Details & Tech Stack' }}
                </span>
                <span class="icon-circle">
                  <i
                    class="fas fa-chevron-down chevron-icon"
                    :class="{ 'rotated': isExpanded(index) }"
                  ></i>
                </span>
              </button>
            </div>

            <!-- Expandable Full Details Section -->
            <div
              :id="`exp-details-${index}`"
              class="expandable-panel"
              :class="{ 'open': isExpanded(index) }"
              role="region"
              :aria-hidden="!isExpanded(index)"
            >
              <div class="expanded-inner-body">
                <!-- Full Description if distinct -->
                <div
                  v-if="job.description && job.description !== job.shortDescription"
                  class="full-overview"
                >
                  <p>{{ job.description }}</p>
                </div>

                <!-- Achievements & Impact -->
                <div class="achievements-block">
                  <h4 class="details-heading">
                    <i class="fas fa-award"></i> Key Impact & Production Responsibilities:
                  </h4>
                  <ul class="achievements-list">
                    <li v-for="(achievement, achIdx) in job.achievements" :key="achIdx">
                      <i class="fas fa-check-circle check-icon"></i>
                      <span>{{ achievement }}</span>
                    </li>
                  </ul>
                </div>

                <!-- Tech Stack Tags -->
                <div v-if="job.skills && job.skills.length" class="tech-stack-block">
                  <h4 class="details-heading">
                    <i class="fas fa-code-branch"></i> Technologies & Tools Utilized:
                  </h4>
                  <div class="skills-chips">
                    <span
                      v-for="(skill, sIdx) in job.skills"
                      :key="sIdx"
                      class="skill-chip"
                    >
                      {{ skill }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
</template>

<script src="./ExperienceSection.js"></script>
<style src="./ExperienceSection.scss" lang="scss"></style>