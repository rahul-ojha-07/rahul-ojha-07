<template>
  <div v-if="!inHome && !inContact" class="floating-contact-container">
    <a
      href="#contact"
      class="floating-contact-btn"
      aria-label="Contact Rahul Ojha"
      title="Get in touch"
    >
      <span class="status-pulse"></span>
      <i class="fas fa-comment-dots"></i>
      <span class="btn-label">Let's Talk</span>
    </a>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue';

const inHome = ref(true);
const inContact = ref(false);
let observer;

onMounted(() => {
  // Both sections already offer a direct way to get in touch.
  const home = document.getElementById('home');
  const contact = document.getElementById('contact');
  inHome.value = !!home;
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target === home) inHome.value = entry.isIntersecting;
      if (entry.target === contact) inContact.value = entry.isIntersecting;
    }
  });
  if (home) observer.observe(home);
  if (contact) observer.observe(contact);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped lang="scss">
.floating-contact-container {
  position: fixed;
  bottom: 2rem;
  left: 2rem;
  z-index: 900;

  @media (max-width: 768px) {
    bottom: 1.5rem;
    left: 1rem;
  }
}

.floating-contact-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  background: var(--bg-card);
  color: var(--text-primary);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  padding: 0.65rem 1.15rem;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  box-shadow: var(--shadow-lg);
  transition: all var(--transition-normal);

  i {
    color: var(--color-primary);
    font-size: 1.05rem;
  }

  &:hover {
    transform: translateY(-3px);
    border-color: var(--color-primary);
    box-shadow: var(--shadow-glow), var(--shadow-xl);
    background: var(--bg-secondary);
    color: var(--color-primary);
  }

  @media (max-width: 1420px) {
    padding: 0.65rem;
    .btn-label {
      display: none;
    }
  }
}

.status-pulse {
  width: 8px;
  height: 8px;
  background-color: var(--color-success);
  border-radius: 50%;
  position: relative;
  display: inline-block;

  &::after {
    content: '';
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    border: 2px solid var(--color-success);
    opacity: 0.8;
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
}

@keyframes pulse {
  0% {
    transform: scale(0.9);
    opacity: 0.9;
  }
  70% {
    transform: scale(2.2);
    opacity: 0;
  }
  100% {
    transform: scale(2.2);
    opacity: 0;
  }
}
</style>
