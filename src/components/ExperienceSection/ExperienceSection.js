export default {
  name: "ExperienceSection",
  props: {
    experiences: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      expandedIndexes: [],
      logoErrors: {},
      animatingCards: {},
    };
  },
  methods: {
    async toggleDetails(index) {
      if (this.animatingCards[index]) return;

      const cardEl = document.getElementById(`experience-card-${index}`);
      if (!cardEl) {
        this._toggleState(index);
        return;
      }

      const logoBoxEl = cardEl.querySelector(".logo-box");
      const contentEl = cardEl.querySelector(".content-column");

      if (!logoBoxEl || !contentEl) {
        this._toggleState(index);
        return;
      }

      // Mark card as animating
      this.animatingCards = { ...this.animatingCards, [index]: true };

      // 1. FIRST: Capture bounding boxes before state mutation
      const firstLogo = logoBoxEl.getBoundingClientRect();
      const firstContent = contentEl.getBoundingClientRect();

      // 2. Toggle reactive state
      this._toggleState(index);

      // 3. LAST: Wait for Vue to apply DOM layout in the new state
      await this.$nextTick();

      const lastLogo = logoBoxEl.getBoundingClientRect();
      const lastContent = contentEl.getBoundingClientRect();

      // 4. INVERT: Calculate exact pixel position & scale deltas
      const dxLogo = firstLogo.left - lastLogo.left;
      const dyLogo = firstLogo.top - lastLogo.top;
      const scaleLogoX = lastLogo.width > 0 ? firstLogo.width / lastLogo.width : 1;
      const scaleLogoY = lastLogo.height > 0 ? firstLogo.height / lastLogo.height : 1;

      const dxContent = firstContent.left - lastContent.left;
      const dyContent = firstContent.top - lastContent.top;

      // Apply initial inverted transforms synchronously with no transition
      logoBoxEl.style.transition = "none";
      logoBoxEl.style.transformOrigin = "top left";
      logoBoxEl.style.transform = `translate(${dxLogo}px, ${dyLogo}px) scale(${scaleLogoX}, ${scaleLogoY})`;

      contentEl.style.transition = "none";
      contentEl.style.transformOrigin = "top left";
      contentEl.style.transform = `translate(${dxContent}px, ${dyContent}px)`;

      // Force browser reflow to commit inverted positions
      void logoBoxEl.offsetHeight;
      void contentEl.offsetHeight;

      // 5. PLAY: Animate smoothly to natural layout position
      requestAnimationFrame(() => {
        const transitionStyle = "transform 0.52s cubic-bezier(0.16, 1, 0.3, 1)";

        logoBoxEl.style.transition = transitionStyle;
        logoBoxEl.style.transform = "translate(0, 0) scale(1, 1)";

        contentEl.style.transition = transitionStyle;
        contentEl.style.transform = "translate(0, 0)";

        // Clean up inline styles once transition completes
        setTimeout(() => {
          logoBoxEl.style.transition = "";
          logoBoxEl.style.transform = "";
          logoBoxEl.style.transformOrigin = "";

          contentEl.style.transition = "";
          contentEl.style.transform = "";
          contentEl.style.transformOrigin = "";

          const updatedAnimating = { ...this.animatingCards };
          delete updatedAnimating[index];
          this.animatingCards = updatedAnimating;
        }, 550);
      });
    },

    _toggleState(index) {
      const pos = this.expandedIndexes.indexOf(index);
      if (pos > -1) {
        this.expandedIndexes.splice(pos, 1);
      } else {
        this.expandedIndexes.push(index);
      }
    },

    isExpanded(index) {
      return this.expandedIndexes.includes(index);
    },

    formatDuration(job) {
      if (job.startDate && job.endDate) {
        return `${job.startDate} - ${job.endDate}`;
      }
      return job.date || "";
    },

    onLogoError(index) {
      this.logoErrors = {
        ...this.logoErrors,
        [index]: true,
      };
    },

    isCurrentJob(job) {
      const end = (job.endDate || job.date || "").toLowerCase();
      return end.includes("present");
    },
  },
};