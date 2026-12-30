import KineticRotatorComponent from "@/components/KineticRotatorComponent.vue";
import { appendUtmParameters } from "@/utils/utmUtils";

export default {
  name: "HomeSection",
  components: {
    KineticRotatorComponent,
  },
  props: {
    visible: { type: Object, required: true },
    profile: {
      type: Object,
      default: () => ({
        name: "Rahul Ojha",
        bio: "",
        typewriterRoles: [],
        resumeUrl: "#",
        socialLinks: [],
        availability: "Open to high-impact backend & cloud engineering roles"
      }),
    },
  },
  methods: {
    formatLink(url) {
      return appendUtmParameters(url);
    },
    scrollTo(targetId) {
      const el = document.querySelector(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    },
  },
};