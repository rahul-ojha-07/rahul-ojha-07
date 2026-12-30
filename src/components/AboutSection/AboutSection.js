export default {
  name: "AboutSection",
  props: {
    aboutData: {
      type: Object,
      default: () => ({
        headline: "",
        paragraphs: [],
        metrics: [],
      }),
    },
    skillsData: {
      type: Object,
      default: () => ({
        categories: [],
      }),
    },
  },
  data() {
    return {
      selectedCategory: "all",
    };
  },
  computed: {
    displayedSkills() {
      if (!this.skillsData || !this.skillsData.categories) return [];

      if (this.selectedCategory === "all") {
        const all = [];
        this.skillsData.categories.forEach((cat) => {
          cat.items.forEach((item) => {
            if (!all.includes(item)) all.push(item);
          });
        });
        return all;
      }

      const found = this.skillsData.categories.find(
        (cat) => cat.id === this.selectedCategory
      );
      return found ? found.items : [];
    },
  },
};