<template>
  <header class="header-root" :class="{ 'scrolled': isScrolled }">
    <!-- Scroll Progress Bar -->
    <div
      class="scroll-progress-bar"
      :style="{ width: `${scrollProgress}%` }"
      role="progressbar"
      :aria-valuenow="Math.round(scrollProgress)"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-label="Page reading progress"
    ></div>

    <nav class="navbar" aria-label="Main Navigation">
      <div class="logo">
        <a href="#portfolio-app" class="logo-link" @click="handleNavClick('#portfolio-app')">
          <img src="@/assets/profile.jpeg?w=126&h=126&format=webp" alt="" width="42" height="42" class="logo-photo" />
          <span class="logo-text">Rahul Ojha<span aria-hidden="true">.</span></span>
        </a>
      </div>

      <!-- Desktop Nav Links -->
      <ul class="nav-links desktop-nav" id="desktop-nav-links">
        <li v-for="link in links" :key="link.id">
          <a :href="'#' + link.id" class="nav-link"
            :aria-current="link.id === (currentSection || links[0].id) ? 'location' : undefined"
            @click="handleNavClick('#' + link.id)">{{ link.label }}</a>
        </li>
      </ul>

      <div class="header-actions">
        <!-- Search Trigger Button -->
        <button
          type="button"
          v-if="canSearch"
          class="action-btn search-trigger"
          @click="$emit('open-search')"
          aria-label="Search portfolio (Shortcut: /)"
          title="Search portfolio (/)"
        >
          <i class="fas fa-search"></i>
          <span class="search-kbd-hint">/</span>
        </button>

        <button
          type="button"
          class="action-btn theme-toggle"
          aria-label="Dark mode"
          :aria-pressed="isDark"
          :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleTheme"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <g v-if="isDark">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5" />
            </g>
            <path v-else d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
          </svg>
        </button>

        <!-- Mobile Hamburger Button -->
        <button
          type="button"
          class="hamburger-menu"
          :class="{ 'active': isMobileMenuOpen }"
          @click="toggleMobileMenu"
          aria-label="Toggle navigation menu"
          :aria-expanded="isMobileMenuOpen ? 'true' : 'false'"
          aria-controls="mobile-nav-drawer"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>

    <!-- Mobile Drawer Navigation -->
    <Transition name="drawer">
      <div
        v-if="isMobileMenuOpen"
        id="mobile-nav-drawer"
        class="mobile-drawer-overlay"
        @click.self="closeMobileMenu"
      >
        <div class="mobile-drawer">
          <div class="drawer-header">
            <span class="drawer-title">Navigation</span>
            <button
              type="button"
              class="btn-close-drawer"
              @click="closeMobileMenu"
              aria-label="Close menu"
            >
              <i class="fas fa-times"></i>
            </button>
          </div>

          <ul class="mobile-nav-links">
            <li v-for="link in links" :key="link.id">
              <a :href="'#' + link.id" class="mobile-nav-link" @click="handleNavClick('#' + link.id)"><i class="fas" :class="link.icon"></i> {{ link.label }}</a>
            </li>
          </ul>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script src="./HeaderComponent.js"></script>
<style src="./HeaderComponent.scss" lang="scss"></style>
