<template>
  <div id="portfolio-app" class="app-root">
    <!-- Accessibility: Skip to Content link for keyboard users -->
    <a href="#main-content" class="skip-to-content">Skip to main content</a>

    <!-- Header Navigation with Sticky Bar, Search Trigger, Mobile Drawer -->
    <HeaderComponent
      :links="links"
      :can-search="canSearch"
      @open-search="isSearchModalOpen = true"
    />

    <!-- Skeleton Loading Screen while dynamic data.json is fetched -->
    <SkeletonLoader v-if="isLoading" />

    <!-- Error State if data.json fails to load -->
    <div v-else-if="loadError" class="section-wrapper error-wrapper">
      <div class="error-card">
        <i class="fas fa-exclamation-triangle"></i>
        <h3>Unable to load portfolio data</h3>
        <p>{{ loadError }}</p>
        <button type="button" class="btn btn-primary" @click="fetchData">
          <i class="fas fa-redo"></i> Retry Loading
        </button>
      </div>
    </div>

    <!-- Main Content Area -->
    <main v-else-if="portfolioData" id="main-content">
      <HomeSection v-if="visible.home" :visible="visible" :profile="portfolioData.profile || {}" />
      <AboutSection v-if="visible.about"
        :about-data="portfolioData.about || {}"
        :skills-data="portfolioData.skills || {}"
      />
      <ExperienceSection v-if="visible.experience" :experiences="portfolioData.experiences || []" />
      <ProjectsSection v-if="visible.projects" :projects="portfolioData.projects || []" />
      <ArticlesSection v-if="visible.articles"
        :articles="portfolioData.articles || []"
        :medium-profile="portfolioData.profile?.socialLinks?.find(link => link.platform === 'Medium')?.url"
      />
      <EducationSection v-if="visible.education" :educations="portfolioData.education || []" />
      <FaqSection v-if="visible.faq" :faqs="portfolioData.faqs || []" />
      <ContactSection v-if="visible.contact"
        :profile="portfolioData.profile || {}"
        @request-confirm="openConfirmModal"
      />
    </main>

    <!-- Global Footer -->
    <FooterComponent :links="links" :profile="portfolioData?.profile || {}" />

    <!-- Persistent Floating Contact Action Button -->
    <FloatingContactButton v-if="visible.contact" />

    <!-- Scroll Back to Top Button -->
    <ScrollTopButton />

    <!-- Cookie Consent Banner -->
    <CookieConsent />

    <!-- Full-Site Search Modal -->
    <SearchModal
      :is-open="isSearchModalOpen"
      :portfolio-data="searchData"
      @close="isSearchModalOpen = false"
      @confirm-clear="handleSearchClearPrompt"
    />

    <!-- Global Destructive Action Confirmation Modal -->
    <ConfirmModal
      :is-open="confirmModal.isOpen"
      :title="confirmModal.title"
      :message="confirmModal.message"
      :confirm-text="confirmModal.confirmText"
      :cancel-text="confirmModal.cancelText"
      :confirm-type="confirmModal.confirmType"
      @confirm="onConfirmModalAction"
      @cancel="closeConfirmModal"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue';
import HeaderComponent from './components/HeaderComponent/HeaderComponent.vue';
import HomeSection from './components/HomeSection/HomeSection.vue';
import AboutSection from './components/AboutSection/AboutSection.vue';
import ExperienceSection from './components/ExperienceSection/ExperienceSection.vue';
import ProjectsSection from './components/ProjectsSection/ProjectsSection.vue';
import ArticlesSection from './components/ArticlesSection/ArticlesSection.vue';
import EducationSection from './components/EducationSection/EducationSection.vue';
import FaqSection from './components/FaqSection/FaqSection.vue';
import ContactSection from './components/ContactSection/ContactSection.vue';
import FooterComponent from './components/FooterComponent/FooterComponent.vue';

// Modern Interactive Utilities
import SkeletonLoader from './components/common/SkeletonLoader.vue';
import ScrollTopButton from './components/common/ScrollTopButton.vue';
import FloatingContactButton from './components/common/FloatingContactButton.vue';
import CookieConsent from './components/common/CookieConsent.vue';
import SearchModal from './components/common/SearchModal.vue';
import ConfirmModal from './components/common/ConfirmModal.vue';

import { usePortfolioData, type Portfolio } from './services/dataService';
import { initializeUtmAutoTracker } from './utils/utmUtils';

const props = defineProps<{ initialData?: Portfolio }>();
const { portfolioData, isLoading, loadError, fetchData } = usePortfolioData(props.initialData);
const isSearchModalOpen = ref(false);

const visible = computed(() => {
  const flags = portfolioData.value?.sectionVisibility;
  const loaded = !!portfolioData.value;
  return {
    home: loaded && flags?.home !== false,
    about: loaded && flags?.about !== false,
    experience: loaded && flags?.experience !== false,
    projects: loaded && flags?.projects !== false,
    articles: loaded && flags?.articles !== false,
    education: loaded && flags?.education !== false,
    faq: loaded && flags?.faq !== false,
    contact: loaded && flags?.contact !== false,
  };
});

const navigation = [
  { id: 'home', label: 'Home', icon: 'fa-home' },
  { id: 'about', label: 'About', icon: 'fa-user' },
  { id: 'experience', label: 'Experience', icon: 'fa-briefcase' },
  { id: 'projects', label: 'Projects', icon: 'fa-laptop-code' },
  { id: 'articles', label: 'Articles', icon: 'fa-newspaper' },
  { id: 'education', label: 'Education', icon: 'fa-graduation-cap' },
  { id: 'faq', label: 'FAQ', icon: 'fa-question-circle' },
  { id: 'contact', label: 'Contact', icon: 'fa-envelope' },
] as const;

const links = computed(() => navigation.filter(link => visible.value[link.id]));

const searchData = computed(() => {
  const data = portfolioData.value;
  const show = visible.value;
  return {
    projects: show.projects ? data?.projects : undefined,
    experiences: show.experience ? data?.experiences : undefined,
    skills: show.about ? data?.skills : undefined,
    articles: show.articles ? data?.articles : undefined,
    faqs: show.faq ? data?.faqs : undefined,
  };
});
const canSearch = computed(() => Object.values(searchData.value).some(Boolean));

interface Confirmation {
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  confirmType?: string;
  onConfirm?: () => void;
}

const confirmModal = ref<Confirmation & { isOpen: boolean }>({ isOpen: false });

function openConfirmModal(options: Confirmation) {
  confirmModal.value = {
    isOpen: true,
    title: 'Are you sure?',
    message: 'This action cannot be undone.',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    confirmType: 'danger',
    ...options,
  };
}

function closeConfirmModal() {
  confirmModal.value.isOpen = false;
  confirmModal.value.onConfirm = undefined;
}

function onConfirmModalAction() {
  confirmModal.value.onConfirm?.();
  closeConfirmModal();
}

function handleSearchClearPrompt(onConfirm: () => void) {
  openConfirmModal({
    title: 'Clear Search Query?',
    message: 'Are you sure you want to clear your current search query?',
    confirmText: 'Clear Query',
    cancelText: 'Keep Query',
    onConfirm,
  });
}

function handleGlobalKeydown(event: KeyboardEvent) {
  if (!canSearch.value) return;
  const typing = event.target instanceof Element && event.target.matches('input, textarea');
  if ((event.key === '/' && !typing) ||
      ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
    event.preventDefault();
    isSearchModalOpen.value = true;
  }
}

onMounted(() => {
  fetchData();
  initializeUtmAutoTracker();
  window.addEventListener('keydown', handleGlobalKeydown);
});

onBeforeUnmount(() => window.removeEventListener('keydown', handleGlobalKeydown));
</script>

<style src="./styles/App.scss" lang="scss"></style>
<style scoped lang="scss">
.app-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

main {
  flex-grow: 1;
}

.error-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;

  .error-card {
    text-align: center;
    background: var(--bg-card);
    border: 1px solid var(--color-error);
    border-radius: var(--radius-lg);
    padding: 3rem 2rem;
    max-width: 480px;

    i {
      font-size: 3rem;
      color: var(--color-error);
      margin-bottom: 1rem;
    }

    h3 {
      margin-bottom: 0.5rem;
    }

    p {
      color: var(--text-secondary);
      margin-bottom: 1.5rem;
    }

    .btn-primary {
      background: var(--color-primary);
      color: var(--text-inverse);
      padding: 0.75rem 1.5rem;
    }
  }
}
</style>
