import { appendUtmParameters } from "@/utils/utmUtils";

export default {
  name: "ProjectsSection",
  props: {
    projects: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      activeFilter: "all",
    };
  },
  computed: {
    uniqueCategories() {
      const cats = new Set();
      this.projects.forEach((p) => {
        if (p.category) cats.add(p.category);
      });
      return Array.from(cats);
    },
    filteredProjects() {
      if (this.activeFilter === "all") {
        return this.projects;
      }
      if (this.activeFilter === "featured") {
        return this.projects.filter((p) => p.featured);
      }
      return this.projects.filter((p) => p.category === this.activeFilter);
    },
  },
  methods: {
    formatLink(url) {
      return appendUtmParameters(url);
    },
  },
};