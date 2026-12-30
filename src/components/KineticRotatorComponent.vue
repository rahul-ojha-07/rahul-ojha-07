<template>
  <div
    class="kinetic-rotator-container"
    aria-live="polite"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
  >
    <div class="rotator-phrase">
      <span v-if="prefix" class="rotator-prefix">{{ prefix }}</span>
      <div class="rotator-viewport">
        <transition name="kinetic-morph" mode="out-in">
          <span :key="currentIndex" class="rotator-role">
            {{ currentRole }}
          </span>
        </transition>
      </div>
    </div>

    <!-- Minimal Modern Indicator Pills -->
    <div
      v-if="roles && roles.length > 1"
      class="rotator-indicators"
      role="tablist"
      aria-label="Role selector"
    >
      <button
        v-for="(role, index) in roles"
        :key="index"
        type="button"
        role="tab"
        :aria-selected="index === currentIndex"
        :aria-label="`Switch to role: ${role}`"
        class="indicator-pill"
        :class="{ active: index === currentIndex }"
        @click="selectRole(index)"
      >
        <span class="pill-bar">
          <span
            v-if="index === currentIndex"
            :key="`${index}-${timerKey}`"
            class="pill-progress"
            :class="{ paused: isPaused }"
            :style="{ animationDuration: `${intervalDuration}ms` }"
          ></span>
        </span>
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "KineticRotatorComponent",
  props: {
    prefix: {
      type: String,
      default: "I am a"
    },
    roles: {
      type: Array,
      default: () => [
        "Senior Software Engineer",
        "Java & Spring Boot Specialist",
        "Distributed Systems Engineer",
        "Cloud & Kubernetes Architect"
      ]
    },
    intervalDuration: {
      type: Number,
      default: 3600
    }
  },
  data() {
    return {
      currentIndex: 0,
      timer: null,
      isPaused: false,
      timerKey: 0
    };
  },
  computed: {
    currentRole() {
      if (!this.roles || this.roles.length === 0) {
        return "Software Engineer";
      }
      return this.roles[this.currentIndex] || this.roles[0];
    }
  },
  mounted() {
    this.startRotation();
  },
  beforeUnmount() {
    this.stopRotation();
  },
  methods: {
    startRotation() {
      this.stopRotation();
      this.timerKey++;
      this.timer = setTimeout(() => {
        this.nextRole();
      }, this.intervalDuration);
    },
    stopRotation() {
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
    },
    nextRole() {
      if (this.roles && this.roles.length > 1) {
        this.currentIndex = (this.currentIndex + 1) % this.roles.length;
      }
      if (!this.isPaused) {
        this.startRotation();
      }
    },
    selectRole(index) {
      if (index === this.currentIndex) return;
      this.currentIndex = index;
      if (!this.isPaused) {
        this.startRotation();
      }
    },
    onMouseEnter() {
      this.isPaused = true;
      this.stopRotation();
    },
    onMouseLeave() {
      this.isPaused = false;
      this.startRotation();
    }
  }
};
</script>

<style scoped lang="scss">
.kinetic-rotator-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-bottom: 0.6rem;
  width: 100%;
  user-select: none;

  @media (max-width: 820px) {
    align-items: center;
  }
}

.rotator-phrase {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: clamp(1.25rem, 2.3vw, 1.85rem);
  line-height: 1.3;
  text-align: center;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 0.25rem;
    font-size: clamp(1rem, 5.1vw, 1.45rem);
  }
}

.rotator-prefix {
  color: var(--text-secondary);
  font-weight: 600;
  opacity: 0.9;
}

.rotator-viewport {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  min-height: 1.3em;

  @media (max-width: 640px) {
    min-height: 2.2rem;
  }
}

.rotator-role {
  display: inline-block;
  color: var(--text-primary);
  font-weight: 600;
  letter-spacing: -0.02em;
  will-change: transform, opacity, filter;
}

/* Kinetic Morph Transition: Linear/Apple Style */
.kinetic-morph-enter-active {
  transition: opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
              filter 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.kinetic-morph-leave-active {
  transition: opacity 0.28s cubic-bezier(0.4, 0, 1, 1),
              transform 0.28s cubic-bezier(0.4, 0, 1, 1),
              filter 0.28s cubic-bezier(0.4, 0, 1, 1);
}

.kinetic-morph-enter-from {
  opacity: 0;
  transform: translateY(22px) scale(0.96);
  filter: blur(8px);
}

.kinetic-morph-leave-to {
  opacity: 0;
  transform: translateY(-18px) scale(0.96);
  filter: blur(6px);
}

/* Minimal Modern Indicator Pills */
.rotator-indicators {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  margin-top: 0.2rem;
}

.indicator-pill {
  background: transparent;
  border: none;
  padding: 10px 2px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-full);
  transition: transform var(--transition-fast);

  &:hover {
    transform: scale(1.1);
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
}

.pill-bar {
  display: block;
  width: 20px;
  height: 4px;
  border-radius: var(--radius-full);
  background: var(--border-subtle);
  overflow: hidden;
  position: relative;
  transition: width 0.35s cubic-bezier(0.16, 1, 0.3, 1),
              background-color 0.3s ease;

  .indicator-pill.active & {
    width: 32px;
    background: var(--color-primary-light);
  }
}

.pill-progress {
  display: block;
  height: 100%;
  width: 0%;
  background: var(--color-accent);
  border-radius: var(--radius-full);
  animation: progressFill linear forwards;

  &.paused {
    animation-play-state: paused;
  }
}

@keyframes progressFill {
  from {
    width: 0%;
  }
  to {
    width: 100%;
  }
}

/* Reduced Motion Preference for Accessibility */
@media (prefers-reduced-motion: reduce) {
  .kinetic-morph-enter-active,
  .kinetic-morph-leave-active {
    transition: opacity 0.25s ease !important;
    transform: none !important;
    filter: none !important;
  }

  .kinetic-morph-enter-from,
  .kinetic-morph-leave-to {
    opacity: 0 !important;
    transform: none !important;
    filter: none !important;
  }

  .pill-progress {
    animation: none !important;
    width: 100% !important;
  }
}
</style>
