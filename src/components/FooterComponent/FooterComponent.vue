<template>
  <footer class="footer-root">
    <div class="footer-content">
      <div class="footer-brand">
        <div class="footer-logo">
          <span class="logo-mark">&lt;/&gt;</span>
          <span class="logo-text">Rahul Ojha</span>
        </div>
        <p class="brand-tagline">
          {{ profile.title || 'Senior Software Engineer' }} &bull; Crafting scalable backends and distributed architectures.
        </p>
      </div>

      <!-- Quick Nav Links -->
      <ul class="footer-nav">
        <li v-for="link in links" :key="link.id">
          <a :href="'#' + link.id" class="footer-link">{{ link.label }}</a>
        </li>
      </ul>

      <!-- Social Media Icons with UTM parameters -->
      <div class="footer-social">
        <a
          v-for="(social, index) in profile.socialLinks"
          :key="index"
          :href="formatLink(social.url)"
          target="_blank"
          rel="noopener noreferrer"
          class="social-icon-btn"
          :aria-label="`Visit Rahul's ${social.platform} profile`"
          :title="social.platform"
        >
          <i :class="social.icon"></i>
        </a>
      </div>

      <!-- Copyright & Info -->
      <div class="footer-bottom">
        <p>&copy; <span data-allow-mismatch="text">{{ currentYear }}</span> Rahul Ojha. All rights reserved. Built with Vue.js & Docker.</p>
      </div>
    </div>
  </footer>
</template>

<script src="./FooterComponent.js"></script>
<style src="./FooterComponent.scss" lang="scss"></style>
