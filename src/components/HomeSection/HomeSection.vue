<template>
  <section id="home" class="home-section" aria-label="Introduction">
    <div class="home-content">
      <div class="hero-copy">
        <div v-if="profile.availability" class="availability-pill">
          <span class="status-dot"></span>
          {{ profile.availability }}
        </div>

        <h1 class="hero-title">
          Hi, I'm <span class="hero-name">{{ profile.name || 'Rahul Ojha' }}</span>
        </h1>
        <KineticRotatorComponent :roles="profile.typewriterRoles" prefix="" />
        <p class="hero-bio">{{ profile.bio }}</p>

        <div class="hero-cta-group">
          <a v-if="visible.projects" href="#projects" class="btn btn-hero-primary" @click.prevent="scrollTo('#projects')">
            <i class="fas fa-layer-group" aria-hidden="true"></i> Explore Projects
          </a>
          <a
            :href="formatLink(profile.resumeUrl)"
            target="_blank"
            rel="noopener noreferrer"
            class="btn"
            :class="visible.projects ? 'btn-hero-secondary' : 'btn-hero-primary'"
          >
            <i class="far fa-file-lines" aria-hidden="true"></i> View Resume
          </a>
          <a v-if="visible.contact" href="#contact" class="btn btn-hero-secondary" @click.prevent="scrollTo('#contact')">
            <i class="far fa-envelope" aria-hidden="true"></i> Contact Me
          </a>
        </div>

        <div class="hero-social-links" role="group" aria-label="Social media profiles">
          <a
            v-for="social in profile.socialLinks"
            :key="social.url"
            :href="formatLink(social.url)"
            target="_blank"
            rel="noopener noreferrer"
            class="social-btn"
            :aria-label="social.platform"
            :title="social.platform"
          >
            <i :class="social.icon" aria-hidden="true"></i>
          </a>
        </div>
      </div>

      <div class="hero-art" aria-hidden="true">
        <img src="@/assets/undraw/programming.svg" alt="" width="800" height="573" fetchpriority="high" />
        <svg class="art-code" viewBox="0 0 48 32" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 7 3 16l9 9M36 7l9 9-9 9M28 3l-8 26" />
        </svg>
        <svg class="art-cloud" viewBox="0 0 48 36" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
          <path d="M34 31h2a10 10 0 1 0-1-20A14 14 0 0 0 9 16a7.5 7.5 0 0 0 1 15h4M24 34V16m-7 7 7-7 7 7" />
        </svg>
      </div>
    </div>
  </section>
</template>

<script src="./HomeSection.js"></script>
<style src="./HomeSection.scss" lang="scss"></style>
