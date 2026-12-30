export default {
  name: 'HeaderComponent',
  props: {
    links: { type: Array, required: true },
    canSearch: Boolean,
  },
  emits: ['open-search'],
  data() {
    return {
      isDark: false,
      isScrolled: false,
      scrollProgress: 0,
      currentSection: null,
      isMobileMenuOpen: false,
    };
  },
  methods: {
    toggleTheme() {
      this.isDark = !this.isDark;
      const theme = this.isDark ? 'dark' : 'light';
      const root = document.documentElement;
      root.dataset.theme = theme;
      document.querySelector('meta[name="theme-color"]').content =
        this.isDark ? '#151525' : '#ffffff';
      try {
        localStorage.setItem('portfolio_theme', theme);
      } catch {
        // The toggle still works for this page when storage is disabled.
      }
    },
    handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      this.isScrolled = scrollTop > 30;
      this.scrollProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      this.currentSection = this.links.findLast(link => {
        const section = document.getElementById(link.id);
        return section && section.getBoundingClientRect().top <= 100;
      })?.id;
    },
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen;
      if (this.isMobileMenuOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    },
    closeMobileMenu() {
      this.isMobileMenuOpen = false;
      document.body.style.overflow = '';
    },
    handleNavClick(targetHash) {
      this.closeMobileMenu();
      this.$nextTick(() => {
        const el = document.querySelector(targetHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    },
    handleKeydown(e) {
      if (e.key === 'Escape') {
        if (this.isMobileMenuOpen) {
          this.closeMobileMenu();
        }
      }
    }
  },
  mounted() {
    this.isDark = document.documentElement.dataset.theme === 'dark';
    window.addEventListener('scroll', this.handleScroll, { passive: true });
    window.addEventListener('keydown', this.handleKeydown);
    this.handleScroll();
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
    window.removeEventListener('keydown', this.handleKeydown);
    document.body.style.overflow = '';
  }
};
